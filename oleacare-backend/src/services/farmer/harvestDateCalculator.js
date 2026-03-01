const logger = require('../../middleware/logger');
const { MATURITY_STAGES } = require('../../config/constants');
const { addDays, differenceInDays } = require('date-fns');

/**
 * Service for calculating optimal harvest date and predictions
 */
class HarvestDateCalculator {
    /**
     * Calculate optimal harvest date based on maturity data
     * @param {Object} maturityData - Current maturity assessment
     * @param {Object} farmData - Farm and parcel information
     * @param {Object} weatherForecast - Weather predictions
     * @returns {Object} Harvest predictions
     */
    calculateHarvestDate(maturityData, farmData, weatherForecast = null) {
        const currentMaturityIndex = maturityData.maturity_index || 5;
        const currentStage = maturityData.maturity_stage || 'yellow_green';

        // Optimal maturity index for harvest is 6-7 (purple stage)
        const optimalMaturityIndex = 6.5;

        // Calculate days until optimal maturity
        // Assumption: Maturity increases by ~0.15 index points per day in autumn
        const maturityRate = 0.15;
        const daysUntilOptimal = Math.max(0,
            Math.round((optimalMaturityIndex - currentMaturityIndex) / maturityRate)
        );

        const today = new Date();
        const optimalHarvestDate = addDays(today, daysUntilOptimal);

        // Calculate harvest window (±7 days from optimal)
        const earliestHarvestDate = addDays(optimalHarvestDate, -7);
        const latestHarvestDate = addDays(optimalHarvestDate, 7);

        // Predict yield based on maturity stage
        const yieldPrediction = this.predictYield(
            currentMaturityIndex,
            farmData.tree_count || 100,
            farmData.olive_variety || 'Chemlali'
        );

        // Predict oil quality
        const oilQuality = this.predictOilQuality(currentMaturityIndex);

        // Calculate expected income
        const income = this.calculateExpectedIncome(
            yieldPrediction.oil_quantity_liters,
            oilQuality.quality_grade
        );

        return {
            current_maturity: {
                index: currentMaturityIndex,
                stage: currentStage,
                assessment_date: today
            },
            harvest_recommendation: {
                optimal_date: optimalHarvestDate,
                earliest_date: earliestHarvestDate,
                latest_date: latestHarvestDate,
                days_until_optimal: daysUntilOptimal,
                urgency: this.getHarvestUrgency(daysUntilOptimal, currentMaturityIndex)
            },
            yield_prediction: yieldPrediction,
            oil_quality_prediction: oilQuality,
            income_prediction: income,
            confidence: this.calculateConfidence(maturityData)
        };
    }

    /**
     * Predict olive yield and oil quantity
     */
    predictYield(maturityIndex, treeCount, variety) {
        // Average yield per tree in Tunisia
        const avgYieldPerTree = {
            'Chemlali': 25, // kg per tree
            'Chetoui': 30,
            'Oueslati': 28,
            'default': 25
        };

        const baseYield = avgYieldPerTree[variety] || avgYieldPerTree.default;

        // Maturity affects yield (optimal at index 6-7)
        const maturityFactor = maturityIndex >= 6 && maturityIndex <= 7 ? 1.0 : 0.9;

        const totalOliveKg = Math.round(baseYield * treeCount * maturityFactor);

        // Oil extraction rate (15-22% depending on maturity)
        const oilExtractionRate = this.getOilExtractionRate(maturityIndex);
        const oilQuantityLiters = Math.round(totalOliveKg * (oilExtractionRate / 100));

        return {
            olive_quantity_kg: totalOliveKg,
            oil_quantity_liters: oilQuantityLiters,
            oil_extraction_rate: oilExtractionRate,
            yield_per_tree_kg: Math.round(totalOliveKg / treeCount * 10) / 10
        };
    }

    /**
     * Get oil extraction rate based on maturity
     */
    getOilExtractionRate(maturityIndex) {
        if (maturityIndex < 3) return 12; // Green olives
        if (maturityIndex < 5) return 16; // Yellow-green
        if (maturityIndex < 7) return 20; // Purple (optimal)
        return 22; // Black (maximum oil but lower quality)
    }

    /**
     * Predict oil quality based on maturity
     */
    predictOilQuality(maturityIndex) {
        let qualityGrade, acidity, characteristics;

        if (maturityIndex < 4) {
            qualityGrade = 'extra_virgin';
            acidity = 0.4;
            characteristics = 'Fruity, bitter, pungent - Premium quality';
        } else if (maturityIndex < 6) {
            qualityGrade = 'extra_virgin';
            acidity = 0.5;
            characteristics = 'Balanced, fruity - Excellent quality';
        } else if (maturityIndex < 8) {
            qualityGrade = 'virgin';
            acidity = 0.8;
            characteristics = 'Mild, sweet - Good quality';
        } else {
            qualityGrade = 'ordinary';
            acidity = 1.5;
            characteristics = 'Mild, low acidity - Standard quality';
        }

        return {
            quality_grade: qualityGrade,
            estimated_acidity: acidity,
            characteristics,
            market_value: this.getMarketValue(qualityGrade)
        };
    }

    /**
     * Get market value multiplier for quality grade
     */
    getMarketValue(qualityGrade) {
        const values = {
            'extra_virgin': 'High (Premium price)',
            'virgin': 'Medium (Standard price)',
            'ordinary': 'Low (Basic price)'
        };
        return values[qualityGrade] || values.virgin;
    }

    /**
     * Calculate expected income
     */
    calculateExpectedIncome(oilLiters, qualityGrade) {
        // Average prices in Tunisian Dinar (TND) per liter
        const pricesPerLiter = {
            'extra_virgin': 25, // TND
            'virgin': 18,
            'ordinary': 12
        };

        const pricePerLiter = pricesPerLiter[qualityGrade] || pricesPerLiter.virgin;
        const totalRevenue = Math.round(oilLiters * pricePerLiter);

        return {
            estimated_revenue_tnd: totalRevenue,
            price_per_liter_tnd: pricePerLiter,
            currency: 'TND',
            note: 'Prices are estimates based on current market averages'
        };
    }

    /**
     * Determine harvest urgency
     */
    getHarvestUrgency(daysUntilOptimal, currentMaturityIndex) {
        if (currentMaturityIndex > 8) return 'critical'; // Overripe
        if (daysUntilOptimal <= 3) return 'high'; // Very close to optimal
        if (daysUntilOptimal <= 7) return 'medium'; // Within a week
        return 'low'; // Still time
    }

    /**
     * Calculate prediction confidence
     */
    calculateConfidence(maturityData) {
        // Higher confidence if we have recent, high-quality data
        let confidence = 0.7; // Base confidence

        if (maturityData.model_version) confidence += 0.1;
        if (maturityData.maturity_index !== undefined) confidence += 0.1;

        return Math.min(confidence, 0.95);
    }
}

module.exports = new HarvestDateCalculator();
