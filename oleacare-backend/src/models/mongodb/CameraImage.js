const mongoose = require('mongoose');

const cameraImageSchema = new mongoose.Schema({
    camera_id: {
        type: String,
        required: true,
        index: true
    },
    farm_id: {
        type: String,
        required: true,
        index: true
    },
    parcel_id: String,
    timestamp: {
        type: Date,
        required: true,
        index: true,
        default: Date.now
    },
    image_url: {
        type: String,
        required: true // Azure Blob Storage URL
    },
    thumbnail_url: String,
    image_type: {
        type: String,
        enum: ['leaf_closeup', 'fruit_cluster', 'tree_overview', 'aerial_drone', 'manual_upload'],
        required: true
    },
    resolution: {
        width: Number,
        height: Number
    },
    file_size_mb: Number,
    location: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point'
        },
        coordinates: [Number]
    },

    // AI Analysis Results
    analysis_status: {
        type: String,
        enum: ['pending', 'processing', 'completed', 'failed'],
        default: 'pending'
    },
    disease_detection: {
        analyzed: {
            type: Boolean,
            default: false
        },
        detected_diseases: [{
            disease_name: String,
            confidence: Number, // 0-1
            bounding_boxes: [{
                x: Number,
                y: Number,
                width: Number,
                height: Number
            }]
        }],
        severity_score: {
            type: Number,
            min: 0,
            max: 10
        },
        model_version: String
    },
    maturity_assessment: {
        analyzed: {
            type: Boolean,
            default: false
        },
        maturity_stage: {
            type: String,
            enum: ['green', 'yellow_green', 'purple', 'black']
        },
        maturity_index: {
            type: Number, // 0-10 scale
            min: 0,
            max: 10
        },
        estimated_oil_content: Number, // percentage
        model_version: String
    },

    processing_errors: [String]
}, {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

cameraImageSchema.index({ farm_id: 1, timestamp: -1 });
cameraImageSchema.index({ analysis_status: 1 });
cameraImageSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('CameraImage', cameraImageSchema);
