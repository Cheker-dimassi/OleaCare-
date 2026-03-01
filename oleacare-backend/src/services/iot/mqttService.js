const { getMQTTClient } = require('../../config/mqtt');
const SensorReading = require('../../models/mongodb/SensorReading');
const CameraImage = require('../../models/mongodb/CameraImage');
const { validateSensorData } = require('../../utils/dataValidator');
const logger = require('../../middleware/logger');

class MQTTService {
    constructor() {
        this.client = null;
    }

    async initialize() {
        this.client = getMQTTClient();
        this.setupMessageHandler();
    }

    setupMessageHandler() {
        this.client.on('message', async (topic, message) => {
            try {
                // Parse topic: oleacare/{farm_id}/{device_type}/{device_id}
                const topicParts = topic.split('/');
                const farmId = topicParts[1];
                const deviceType = topicParts[2];
                const deviceId = topicParts[3];

                const payload = JSON.parse(message.toString());

                if (deviceType === 'sensor') {
                    await this.processSensorData(farmId, deviceId, payload);
                } else if (deviceType === 'camera') {
                    await this.processCameraData(farmId, deviceId, payload);
                } else if (deviceType === 'status') {
                    await this.processDeviceStatus(farmId, deviceId, payload);
                }
            } catch (error) {
                logger.error('MQTT message processing error:', {
                    topic,
                    error: error.message
                });
            }
        });
    }

    async processSensorData(farmId, nodeId, payload) {
        try {
            // Validate sensor data ranges
            const validation = validateSensorData(payload);
            if (!validation.isValid) {
                logger.warn('Invalid sensor data received:', {
                    farmId,
                    nodeId,
                    errors: validation.errors
                });
                return;
            }

            // Create sensor reading document with new structure
            const sensorReading = new SensorReading({
                node_id: nodeId,
                farm_id: farmId,
                parcel_id: payload.parcel_id,
                timestamp: new Date(payload.timestamp || Date.now()),
                location: {
                    type: 'Point',
                    coordinates: [payload.longitude, payload.latitude]
                },
                sensors: {
                    bme280: payload.sensors?.bme280 || payload.bme280 || {
                        air_temperature: payload.air_temperature,
                        air_humidity: payload.air_humidity,
                        air_pressure: payload.air_pressure
                    },
                    soil_rs485: payload.sensors?.soil_rs485 || payload.soil_rs485 || {
                        soil_ph: payload.soil_ph,
                        soil_temperature: payload.soil_temperature,
                        soil_moisture: payload.soil_moisture
                    },
                    bh1750: payload.sensors?.bh1750 || payload.bh1750 || {
                        light_intensity: payload.light_intensity
                    }
                },
                battery_voltage: payload.battery_voltage,
                signal_strength: payload.rssi,
                data_quality: validation.quality
            });

            await sensorReading.save();

            logger.info('Sensor data processed successfully:', {
                farmId,
                nodeId,
                timestamp: sensorReading.timestamp,
                soilMoisture: sensorReading.sensors.soil_rs485?.soil_moisture,
                soilPH: sensorReading.sensors.soil_rs485?.soil_ph
            });

            // Trigger real-time checks (irrigation need, alerts, etc.)
            await this.checkIrrigationNeed(farmId, sensorReading);
            await this.checkSoilHealth(farmId, sensorReading);

        } catch (error) {
            logger.error('Error processing sensor data:', {
                farmId,
                nodeId,
                error: error.message
            });
        }
    }

    async processCameraData(farmId, cameraId, payload) {
        try {
            const cameraImage = new CameraImage({
                camera_id: cameraId,
                farm_id: farmId,
                parcel_id: payload.parcel_id,
                timestamp: new Date(payload.timestamp || Date.now()),
                image_url: payload.image_url,
                image_type: payload.image_type || 'tree_overview',
                resolution: payload.resolution,
                file_size_mb: payload.file_size_mb,
                location: {
                    type: 'Point',
                    coordinates: [payload.longitude, payload.latitude]
                },
                analysis_status: 'pending'
            });

            await cameraImage.save();

            logger.info('Camera image received:', {
                farmId,
                cameraId,
                imageUrl: payload.image_url
            });

            // Queue for AI analysis (disease detection, maturity assessment)
            await this.queueImageForAIAnalysis(cameraImage);

        } catch (error) {
            logger.error('Error processing camera data:', {
                farmId,
                cameraId,
                error: error.message
            });
        }
    }

    async processDeviceStatus(farmId, deviceId, payload) {
        logger.info('Device status update:', {
            farmId,
            deviceId,
            status: payload.status,
            batteryLevel: payload.battery_percentage
        });

        // Check for low battery alerts
        if (payload.battery_percentage < 20) {
            // TODO: Send low battery alert to farmer
        }
    }

    async checkIrrigationNeed(farmId, sensorReading) {
        // Check soil moisture from RS485 sensor
        const soilMoisture = sensorReading.sensors.soil_rs485?.soil_moisture;

        if (soilMoisture && soilMoisture < 25) { // Critical threshold
            logger.warn('Low soil moisture detected:', {
                farmId,
                nodeId: sensorReading.node_id,
                moisture: soilMoisture
            });

            // TODO: Trigger irrigation recommendation service
        }
    }

    async checkSoilHealth(farmId, sensorReading) {
        // Check soil pH from RS485 sensor
        const soilPH = sensorReading.sensors.soil_rs485?.soil_ph;

        // Optimal pH for olive trees: 6.0-8.0
        if (soilPH && (soilPH < 5.5 || soilPH > 8.5)) {
            logger.warn('Soil pH out of optimal range:', {
                farmId,
                nodeId: sensorReading.node_id,
                pH: soilPH,
                status: soilPH < 5.5 ? 'too acidic' : 'too alkaline'
            });

            // TODO: Create soil health alert
        }
    }

    async queueImageForAIAnalysis(cameraImage) {
        // TODO: Send to Azure Functions or ML service for YOLO analysis
        logger.info('Image queued for AI analysis:', {
            imageId: cameraImage._id,
            imageUrl: cameraImage.image_url
        });
    }
}

module.exports = new MQTTService();
