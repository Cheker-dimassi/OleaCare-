const mongoose = require('mongoose');

const diseaseAlertSchema = new mongoose.Schema({
    farm_id: {
        type: String,
        required: true,
        index: true
    },
    parcel_id: String,
    alert_date: {
        type: Date,
        required: true,
        index: true,
        default: Date.now
    },
    alert_type: {
        type: String,
        enum: ['disease_detected', 'pest_detected', 'environmental_stress', 'equipment_failure', 'low_battery'],
        required: true
    },
    urgency: {
        type: String,
        enum: ['low', 'medium', 'high', 'critical'],
        required: true,
        index: true
    },

    disease_info: {
        disease_name: String,
        severity: Number, // 0-10
        affected_area_percentage: Number,
        confidence: Number, // 0-1
        image_ids: [String], // References to CameraImage documents
        location: {
            type: {
                type: String,
                enum: ['Point'],
                default: 'Point'
            },
            coordinates: [Number]
        }
    },

    message: {
        title: String,
        description: String, // Farmer-friendly explanation
        recommended_action: String,
        estimated_impact: String // e.g., "Potential 15% yield loss if untreated"
    },

    notification: {
        sent: {
            type: Boolean,
            default: false
        },
        sent_at: Date,
        channels: [String], // ['sms', 'email', 'push']
        delivery_status: String
    },

    farmer_response: {
        acknowledged: {
            type: Boolean,
            default: false
        },
        acknowledged_at: Date,
        action_taken: String,
        action_date: Date,
        notes: String,
        resolved: {
            type: Boolean,
            default: false
        },
        resolved_at: Date
    }
}, {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

diseaseAlertSchema.index({ farm_id: 1, alert_date: -1 });
diseaseAlertSchema.index({ urgency: 1, 'farmer_response.acknowledged': 1 });
diseaseAlertSchema.index({ 'disease_info.location': '2dsphere' });

module.exports = mongoose.model('DiseaseAlert', diseaseAlertSchema);
