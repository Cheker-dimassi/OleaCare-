const SensorReading = require('../../models/mongodb/SensorReading');
const CameraImage = require('../../models/mongodb/CameraImage');
const IrrigationRecommendation = require('../../models/mongodb/IrrigationRecommendation');
const DiseaseAlert = require('../../models/mongodb/DiseaseAlert');
const logger = require('../../middleware/logger');

// Try to import PostgreSQL models (optional - may not be set up yet)
let Farm, HarvestRecord;
try {
    Farm = require('../../models/postgresql/Farm');
    HarvestRecord = require('../../models/postgresql/HarvestRecord');
} catch (e) {
    logger.warn('PostgreSQL models not loaded for context builder - using MongoDB only');
}

class ContextBuilder {

    /**
     * Build the full farm context object for the AI agent
     * Pulls from MongoDB (sensors, images) and PostgreSQL (farm info)
     */
    async getFarmContext(farmId) {
        try {
            const [farmInfo, latestSensor, recentDiseases, maturityData, irrigationHistory] =
                await Promise.allSettled([
                    this._getFarmInfo(farmId),
                    this._getLatestSensorReading(farmId),
                    this._getRecentDiseases(farmId),
                    this._getLatestMaturityReading(farmId),
                    this._getIrrigationHistory(farmId)
                ]);

            const farm = farmInfo.value || {};
            const sensor = latestSensor.value || null;
            const diseases = recentDiseases.value || [];
            const maturity = maturityData.value || null;
            const irrigation = irrigationHistory.value || null;

            // --- Extract sensor readings ---
            const bme280 = sensor?.sensors?.bme280 || {};
            const soilRs485 = sensor?.sensors?.soil_rs485 || {};
            const bh1750 = sensor?.sensors?.bh1750 || {};

            // --- Build context object ---
            return {
                // Farm identity
                farmName: farm.farm_name || `Farm ${farmId}`,
                area: farm.total_area_hectares,
                treeCount: farm.tree_count,
                oliveVariety: farm.olive_variety || 'Chemlali',
                region: farm.location_description || 'Sfax, Tunisie',

                // BME280 readings
                airTemp: bme280.air_temperature,
                airHumidity: bme280.air_humidity,
                airPressure: bme280.air_pressure,

                // RS485 soil readings
                soilMoisture: soilRs485.soil_moisture,
                soilPH: soilRs485.soil_ph,
                soilTemperature: soilRs485.soil_temperature,

                // BH1750
                lightIntensity: bh1750.light_intensity,

                // Hardware status
                batteryVoltage: sensor?.battery_voltage,
                lastSensorUpdate: sensor
                    ? this._timeAgo(sensor.timestamp)
                    : 'Aucune donnée',

                // Plant health
                recentDiseases: diseases.map(d => d.name),
                diseasedTreeCount: diseases.reduce((sum, d) => sum + (d.count || 0), 0),
                healthScore: this._calculateHealthScore(diseases, farm.tree_count || 0),

                // Maturity (from ESP32-CAM)
                maturityStage: maturity?.maturityStage,
                maturityIndex: maturity?.maturityIndex,

                // Irrigation
                daysSinceIrrigation: irrigation
                    ? Math.floor((Date.now() - new Date(irrigation.created_at)) / 86400000)
                    : null,
                daysSinceRain: this._estimateDaysSinceRain(sensor),

                // Weather (TODO: wire up a weather API)
                weatherForecast: await this._getWeatherForecast(farm),

                // Historical harvest data
                lastHarvestDate: farm.lastHarvestDate || null,
                lastYearOilLiters: farm.lastYearOilLiters || null,
                lastYearQuality: farm.lastYearQuality || null,
                lastYearRevenue: farm.lastYearRevenue || null
            };

        } catch (err) {
            logger.error('ContextBuilder.getFarmContext error:', err.message);
            return this._emptyContext(farmId);
        }
    }

    // --- Private helpers ---

    async _getFarmInfo(farmId) {
        if (!Farm) return {};
        try {
            const farm = await Farm.findOne({ where: { farm_id: farmId } });
            return farm ? farm.toJSON() : {};
        } catch {
            return {};
        }
    }

    async _getLatestSensorReading(farmId) {
        try {
            return await SensorReading
                .findOne({ farm_id: farmId })
                .sort({ timestamp: -1 })
                .lean();
        } catch {
            return null;
        }
    }

    async _getRecentDiseases(farmId) {
        try {
            const thirtyDaysAgo = new Date(Date.now() - 30 * 86400000);
            const images = await CameraImage.find({
                farm_id: farmId,
                'disease_detection.analyzed': true,
                'disease_detection.detected_diseases.0': { $exists: true },
                timestamp: { $gte: thirtyDaysAgo }
            })
                .select('disease_detection.detected_diseases')
                .limit(50)
                .lean();

            // Aggregate disease counts
            const diseaseMap = {};
            images.forEach(img => {
                (img.disease_detection?.detected_diseases || []).forEach(d => {
                    const key = d.disease_name || d.class_name;
                    if (!diseaseMap[key]) diseaseMap[key] = { name: key, count: 0 };
                    diseaseMap[key].count++;
                });
            });

            return Object.values(diseaseMap);
        } catch {
            return [];
        }
    }

    async _getLatestMaturityReading(farmId) {
        try {
            const img = await CameraImage.findOne({
                farm_id: farmId,
                'maturity_assessment.analyzed': true
            })
                .sort({ timestamp: -1 })
                .lean();

            if (!img?.maturity_assessment) return null;
            return {
                maturityIndex: img.maturity_assessment.maturity_index,
                maturityStage: img.maturity_assessment.stage_description
            };
        } catch {
            return null;
        }
    }

    async _getIrrigationHistory(farmId) {
        try {
            return await IrrigationRecommendation.findOne({ farm_id: farmId })
                .sort({ created_at: -1 })
                .lean();
        } catch {
            return null;
        }
    }

    async _getWeatherForecast(farm) {
        // Placeholder - integrate OpenWeatherMap or Tunisia INM API here
        return [
            '📅 Jour 1: 28°C, ensoleillé, 0% pluie',
            '📅 Jour 2: 30°C, ensoleillé, 5% pluie',
            '📅 Jour 3: 26°C, partiellement nuageux, 15% pluie'
        ].join('\n   ');
    }

    _calculateHealthScore(diseases, totalTrees) {
        if (!diseases.length) return 10;
        const totalDiseased = diseases.reduce((s, d) => s + (d.count || 1), 0);
        const pct = totalTrees > 0 ? (totalDiseased / totalTrees) * 100 : 0;
        if (pct < 1) return 9;
        if (pct < 5) return 7;
        if (pct < 10) return 5;
        if (pct < 20) return 3;
        return 1;
    }

    _estimateDaysSinceRain(sensor) {
        // Simple heuristic: if air humidity > 85% recently, assume rain
        if (!sensor) return null;
        const humidity = sensor.sensors?.bme280?.air_humidity;
        if (humidity && humidity > 85) return 0;
        return null; // Unknown without separate rain log
    }

    _timeAgo(timestamp) {
        if (!timestamp) return 'Inconnue';
        const diff = Date.now() - new Date(timestamp);
        const mins = Math.floor(diff / 60000);
        if (mins < 1) return 'À l\'instant';
        if (mins < 60) return `Il y a ${mins} min`;
        if (mins < 1440) return `Il y a ${Math.floor(mins / 60)} heures`;
        return `Il y a ${Math.floor(mins / 1440)} jours`;
    }

    _emptyContext(farmId) {
        return {
            farmName: `Farm ${farmId}`, area: null, treeCount: null,
            oliveVariety: null, region: null, airTemp: null, airHumidity: null,
            airPressure: null, soilMoisture: null, soilPH: null, soilTemperature: null,
            lightIntensity: null, batteryVoltage: null, lastSensorUpdate: 'Inconnue',
            recentDiseases: [], diseasedTreeCount: 0, healthScore: 5,
            maturityStage: null, maturityIndex: null, daysSinceIrrigation: null,
            daysSinceRain: null, weatherForecast: 'Non disponible',
            lastHarvestDate: null, lastYearOilLiters: null,
            lastYearQuality: null, lastYearRevenue: null
        };
    }
}

module.exports = new ContextBuilder();
