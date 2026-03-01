const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const SensorReading = require('../models/mongodb/SensorReading');
const CameraImage = require('../models/mongodb/CameraImage');
const IrrigationRecommendation = require('../models/mongodb/IrrigationRecommendation');
const DiseaseAlert = require('../models/mongodb/DiseaseAlert');
const Farm = require('../models/postgresql/Farm');
const logger = require('../middleware/logger');

/**
 * @route   GET /api/dashboard/:farmId
 * @desc    Get comprehensive dashboard data for a farm
 * @access  Private
 */
router.get('/:farmId', authenticateToken, async (req, res, next) => {
    try {
        const { farmId } = req.params;

        // Verify farm ownership
        const farm = await Farm.findByPk(farmId);
        if (!farm) {
            return res.status(404).json({
                success: false,
                message: 'Farm not found'
            });
        }

        if (farm.owner_id !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        // Get latest sensor readings (last 24 hours)
        const latestSensorData = await SensorReading.find({
            farm_id: farmId,
            timestamp: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
        })
            .sort({ timestamp: -1 })
            .limit(100);

        // Calculate current averages
        const currentAverages = calculateSensorAverages(latestSensorData);

        // Get active alerts
        const activeAlerts = await DiseaseAlert.find({
            farm_id: farmId,
            'farmer_response.resolved': false
        })
            .sort({ alert_date: -1 })
            .limit(10);

        // Get latest irrigation recommendation
        const latestIrrigation = await IrrigationRecommendation.findOne({
            farm_id: farmId
        })
            .sort({ recommendation_date: -1 });

        // Get recent disease detections
        const recentDiseases = await CameraImage.find({
            farm_id: farmId,
            'disease_detection.analyzed': true,
            'disease_detection.detected_diseases.0': { $exists: true }
        })
            .sort({ timestamp: -1 })
            .limit(5);

        // Get maturity assessment
        const latestMaturity = await CameraImage.findOne({
            farm_id: farmId,
            'maturity_assessment.analyzed': true
        })
            .sort({ timestamp: -1 });

        // Prepare dashboard response
        const dashboardData = {
            farm: {
                id: farm.id,
                name: farm.name,
                total_area_hectares: farm.total_area_hectares,
                tree_count: farm.tree_count,
                olive_variety: farm.olive_variety
            },
            current_conditions: {
                soil_moisture: currentAverages.soil_moisture_15cm,
                temperature: currentAverages.air_temperature,
                humidity: currentAverages.air_humidity,
                last_updated: latestSensorData[0]?.timestamp
            },
            irrigation: {
                needs_irrigation: latestIrrigation?.recommendation.irrigate || false,
                urgency: latestIrrigation?.recommendation.urgency || 'low',
                recommended_volume: latestIrrigation?.recommendation.total_volume_liters,
                reasoning: latestIrrigation?.recommendation.reasoning
            },
            health_status: {
                active_alerts_count: activeAlerts.length,
                critical_alerts: activeAlerts.filter(a => a.urgency === 'critical').length,
                recent_diseases: recentDiseases.map(img => ({
                    disease_name: img.disease_detection.detected_diseases[0]?.disease_name,
                    severity: img.disease_detection.severity_score,
                    detected_at: img.timestamp
                }))
            },
            harvest_prediction: {
                maturity_stage: latestMaturity?.maturity_assessment.maturity_stage,
                maturity_index: latestMaturity?.maturity_assessment.maturity_index,
                estimated_oil_content: latestMaturity?.maturity_assessment.estimated_oil_content,
                // TODO: Add harvest date prediction
                estimated_harvest_date: null,
                estimated_yield_kg: null
            },
            alerts: activeAlerts.map(alert => ({
                id: alert._id,
                type: alert.alert_type,
                urgency: alert.urgency,
                title: alert.message.title,
                description: alert.message.description,
                recommended_action: alert.message.recommended_action,
                date: alert.alert_date
            }))
        };

        res.json({
            success: true,
            data: dashboardData
        });
    } catch (error) {
        next(error);
    }
});

/**
 * Helper function to calculate sensor averages
 */
function calculateSensorAverages(readings) {
    if (readings.length === 0) {
        return {
            soil_moisture_15cm: null,
            soil_moisture_30cm: null,
            air_temperature: null,
            air_humidity: null,
            light_intensity: null
        };
    }

    const sum = readings.reduce((acc, reading) => {
        return {
            soil_moisture_15cm: acc.soil_moisture_15cm + (reading.sensors.soil_moisture_15cm || 0),
            soil_moisture_30cm: acc.soil_moisture_30cm + (reading.sensors.soil_moisture_30cm || 0),
            air_temperature: acc.air_temperature + (reading.sensors.air_temperature || 0),
            air_humidity: acc.air_humidity + (reading.sensors.air_humidity || 0),
            light_intensity: acc.light_intensity + (reading.sensors.light_intensity || 0)
        };
    }, {
        soil_moisture_15cm: 0,
        soil_moisture_30cm: 0,
        air_temperature: 0,
        air_humidity: 0,
        light_intensity: 0
    });

    const count = readings.length;
    return {
        soil_moisture_15cm: Math.round(sum.soil_moisture_15cm / count * 10) / 10,
        soil_moisture_30cm: Math.round(sum.soil_moisture_30cm / count * 10) / 10,
        air_temperature: Math.round(sum.air_temperature / count * 10) / 10,
        air_humidity: Math.round(sum.air_humidity / count * 10) / 10,
        light_intensity: Math.round(sum.light_intensity / count)
    };
}

module.exports = router;
