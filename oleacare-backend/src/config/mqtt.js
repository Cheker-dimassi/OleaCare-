// MQTT Broker configuration for LoRa gateway communication
const mqtt = require('mqtt');

const MQTT_CONFIG = {
    broker: process.env.MQTT_BROKER_URL || 'mqtt://localhost:1883',
    options: {
        clientId: `oleacare_server_${Math.random().toString(16).slice(3)}`,
        username: process.env.MQTT_USERNAME || '',
        password: process.env.MQTT_PASSWORD || '',
        clean: true,
        reconnectPeriod: 5000, // Reconnect every 5 seconds if disconnected
        connectTimeout: 30000,
    },

    // Topic structure: oleacare/{farm_id}/{device_type}/{device_id}
    topics: {
        sensorData: 'oleacare/+/sensor/+',      // All sensor data
        cameraData: 'oleacare/+/camera/+',      // All camera data
        deviceStatus: 'oleacare/+/status/+',    // Device health status
    }
};

let mqttClient = null;

const connectMQTT = () => {
    return new Promise((resolve, reject) => {
        mqttClient = mqtt.connect(MQTT_CONFIG.broker, MQTT_CONFIG.options);

        mqttClient.on('connect', () => {
            console.log('✅ MQTT Broker connected');

            // Subscribe to all relevant topics
            Object.values(MQTT_CONFIG.topics).forEach(topic => {
                mqttClient.subscribe(topic, (err) => {
                    if (err) {
                        console.error(`❌ Failed to subscribe to ${topic}:`, err);
                    } else {
                        console.log(`📡 Subscribed to topic: ${topic}`);
                    }
                });
            });

            resolve(mqttClient);
        });

        mqttClient.on('error', (error) => {
            console.error('❌ MQTT connection error:', error);
            reject(error);
        });

        mqttClient.on('offline', () => {
            console.warn('⚠️  MQTT client offline, attempting reconnect...');
        });

        mqttClient.on('reconnect', () => {
            console.log('🔄 MQTT reconnecting...');
        });
    });
};

const getMQTTClient = () => {
    if (!mqttClient) {
        throw new Error('MQTT client not initialized. Call connectMQTT() first.');
    }
    return mqttClient;
};

module.exports = {
    MQTT_CONFIG,
    connectMQTT,
    getMQTTClient
};
