const mongoose = require('mongoose');

const sensorReadingSchema = new mongoose.Schema({
    node_id: {
        type: String,
        required: true,
        index: true
    },
    farm_id: {
        type: String,
        required: true,
        index: true
    },
    parcel_id: {
        type: String,
        index: true
    },
    timestamp: {
        type: Date,
        required: true,
        index: true,
        default: Date.now
    },
    location: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point'
        },
        coordinates: {
            type: [Number], // [longitude, latitude]
            required: true
        }
    },
    sensors: {
        // BME280 - Air Temperature, Humidity, Pressure
        bme280: {
            air_temperature: {
                type: Number,
                min: -40,
                max: 85 // Celsius (BME280 range)
            },
            air_humidity: {
                type: Number,
                min: 0,
                max: 100 // percentage
            },
            air_pressure: {
                type: Number,
                min: 300,
                max: 1100 // hPa (hectopascals)
            }
        },

        // RS485 Soil Sensor - pH, Temperature, Moisture
        soil_rs485: {
            soil_ph: {
                type: Number,
                min: 3,
                max: 9 // pH scale
            },
            soil_temperature: {
                type: Number,
                min: -40,
                max: 80 // Celsius
            },
            soil_moisture: {
                type: Number,
                min: 0,
                max: 100 // percentage
            }
        },

        // BH1750 - Light Intensity
        bh1750: {
            light_intensity: {
                type: Number,
                min: 1,
                max: 65535 // lux (BH1750 range)
            }
        }
    },
    battery_voltage: {
        type: Number,
        min: 0,
        max: 5 // Volts
    },
    signal_strength: {
        type: Number, // LoRa RSSI in dBm
        min: -140,
        max: 0
    },
    data_quality: {
        type: String,
        enum: ['good', 'warning', 'error'],
        default: 'good'
    }
}, {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

// Compound index for efficient queries
sensorReadingSchema.index({ farm_id: 1, timestamp: -1 });
sensorReadingSchema.index({ node_id: 1, timestamp: -1 });

// Geospatial index for location-based queries
sensorReadingSchema.index({ location: '2dsphere' });

// TTL index: Automatically delete documents older than 90 days
// (Keep recent data in MongoDB, archive to Hadoop for historical analysis)
sensorReadingSchema.index(
    { timestamp: 1 },
    { expireAfterSeconds: 90 * 24 * 60 * 60 } // 90 days
);

module.exports = mongoose.model('SensorReading', sensorReadingSchema);
