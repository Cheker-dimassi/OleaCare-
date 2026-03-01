const mongoose = require('mongoose');

const irrigationRecommendationSchema = new mongoose.Schema({
    farm_id: {
        type: String,
        required: true,
        index: true
    },
    parcel_id: {
        type: String,
        index: true
    },
    recommendation_date: {
        type: Date,
        required: true,
        index: true,
        default: Date.now
    },
    model_version: String,

    input_data: {
        avg_soil_moisture_7d: Number,
        current_soil_moisture: Number,
        weather_forecast_3d: {
            temperature_max: [Number],
            temperature_min: [Number],
            rainfall_probability: [Number],
            rainfall_amount: [Number]
        },
        tree_health_score: Number, // 0-10
        last_irrigation_date: Date,
        days_since_last_rain: Number
    },

    recommendation: {
        irrigate: {
            type: Boolean,
            required: true
        },
        urgency: {
            type: String,
            enum: ['low', 'medium', 'high', 'critical'],
            required: true
        },
        volume_liters_per_tree: Number,
        total_volume_liters: Number,
        optimal_time: String, // e.g., "06:00-08:00"
        duration_hours: Number,
        reasoning: String, // Farmer-friendly explanation
        confidence: {
            type: Number,
            min: 0,
            max: 1
        }
    },

    farmer_action: {
        acknowledged: {
            type: Boolean,
            default: false
        },
        acknowledged_at: Date,
        irrigated: {
            type: Boolean,
            default: false
        },
        irrigation_date: Date,
        actual_volume_liters: Number,
        feedback: String
    }
}, {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

irrigationRecommendationSchema.index({ farm_id: 1, recommendation_date: -1 });
irrigationRecommendationSchema.index({ 'recommendation.urgency': 1, 'farmer_action.acknowledged': 1 });

module.exports = mongoose.model('IrrigationRecommendation', irrigationRecommendationSchema);
