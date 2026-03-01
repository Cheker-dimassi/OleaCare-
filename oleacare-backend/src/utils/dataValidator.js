const { SENSOR_THRESHOLDS } = require('../config/constants');

/**
 * Validates sensor data ranges and returns quality assessment
 */
const validateSensorData = (data) => {
    const errors = [];
    let quality = 'good';

    // Validate BME280 (Air Temperature, Humidity, Pressure)
    if (data.bme280) {
        if (data.bme280.air_temperature !== undefined) {
            if (data.bme280.air_temperature < -40 || data.bme280.air_temperature > 85) {
                errors.push('BME280 air_temperature out of range (-40 to 85°C)');
                quality = 'error';
            }
        }

        if (data.bme280.air_humidity !== undefined) {
            if (data.bme280.air_humidity < 0 || data.bme280.air_humidity > 100) {
                errors.push('BME280 air_humidity out of range (0-100%)');
                quality = 'error';
            }
        }

        if (data.bme280.air_pressure !== undefined) {
            if (data.bme280.air_pressure < 300 || data.bme280.air_pressure > 1100) {
                errors.push('BME280 air_pressure out of range (300-1100 hPa)');
                quality = 'error';
            }
        }
    }

    // Validate RS485 Soil Sensor (pH, Temperature, Moisture)
    if (data.soil_rs485) {
        if (data.soil_rs485.soil_ph !== undefined) {
            if (data.soil_rs485.soil_ph < 3 || data.soil_rs485.soil_ph > 9) {
                errors.push('RS485 soil_ph out of range (3-9)');
                quality = 'error';
            }
        }

        if (data.soil_rs485.soil_temperature !== undefined) {
            if (data.soil_rs485.soil_temperature < -40 || data.soil_rs485.soil_temperature > 80) {
                errors.push('RS485 soil_temperature out of range (-40 to 80°C)');
                quality = 'error';
            }
        }

        if (data.soil_rs485.soil_moisture !== undefined) {
            if (data.soil_rs485.soil_moisture < 0 || data.soil_rs485.soil_moisture > 100) {
                errors.push('RS485 soil_moisture out of range (0-100%)');
                quality = 'error';
            }
        }
    }

    // Validate BH1750 (Light Intensity)
    if (data.bh1750) {
        if (data.bh1750.light_intensity !== undefined) {
            if (data.bh1750.light_intensity < 1 || data.bh1750.light_intensity > 65535) {
                errors.push('BH1750 light_intensity out of range (1-65535 lux)');
                quality = 'error';
            }
        }
    }

    // Validate battery voltage
    if (data.battery_voltage !== undefined) {
        if (data.battery_voltage < 0 || data.battery_voltage > 5) {
            errors.push('battery_voltage out of range (0-5V)');
            quality = 'warning';
        } else if (data.battery_voltage < 3.0) {
            quality = quality === 'good' ? 'warning' : quality;
        }
    }

    // Check for missing critical fields
    const requiredFields = ['latitude', 'longitude'];
    const missingFields = requiredFields.filter(field => data[field] === undefined);

    // Check for at least one sensor group
    if (!data.bme280 && !data.soil_rs485 && !data.bh1750) {
        errors.push('No sensor data provided (BME280, RS485, or BH1750)');
        quality = 'error';
    }

    if (missingFields.length > 0) {
        errors.push(`Missing required fields: ${missingFields.join(', ')}`);
        quality = 'warning';
    }

    return {
        isValid: errors.length === 0 || quality !== 'error',
        quality,
        errors
    };
};

/**
 * Checks if sensor readings indicate critical conditions
 */
const checkCriticalConditions = (sensorData) => {
    const alerts = [];

    // Critical soil moisture
    if (sensorData.soil_moisture_15cm < SENSOR_THRESHOLDS.SOIL_MOISTURE.CRITICAL_LOW) {
        alerts.push({
            type: 'critical_low_moisture',
            severity: 'critical',
            message: 'Soil moisture critically low - immediate irrigation needed'
        });
    }

    // Frost risk
    if (sensorData.air_temperature < SENSOR_THRESHOLDS.TEMPERATURE.FROST_RISK) {
        alerts.push({
            type: 'frost_risk',
            severity: 'critical',
            message: 'Frost risk detected - protect trees'
        });
    }

    // Heat stress
    if (sensorData.air_temperature > SENSOR_THRESHOLDS.TEMPERATURE.HEAT_STRESS) {
        alerts.push({
            type: 'heat_stress',
            severity: 'high',
            message: 'Extreme heat detected - check irrigation'
        });
    }

    // Low battery
    if (sensorData.battery_voltage < SENSOR_THRESHOLDS.BATTERY.CRITICAL / 100 * 5) {
        alerts.push({
            type: 'low_battery',
            severity: 'medium',
            message: 'Sensor battery critically low'
        });
    }

    return alerts;
};

module.exports = {
    validateSensorData,
    checkCriticalConditions
};
