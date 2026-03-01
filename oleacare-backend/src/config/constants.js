// Application constants and configuration
module.exports = {
    // Sensor thresholds
    SENSOR_THRESHOLDS: {
        SOIL_MOISTURE: {
            CRITICAL_LOW: 20,
            LOW: 30,
            OPTIMAL_MIN: 40,
            OPTIMAL_MAX: 60,
            HIGH: 70
        },
        TEMPERATURE: {
            FROST_RISK: 2,
            COLD: 10,
            OPTIMAL_MIN: 15,
            OPTIMAL_MAX: 30,
            HEAT_STRESS: 38
        },
        BATTERY: {
            CRITICAL: 15,
            LOW: 25,
            GOOD: 50
        }
    },

    // Olive maturity stages
    MATURITY_STAGES: {
        GREEN: { index: 0, name: 'Green', oilContent: 12 },
        YELLOW_GREEN: { index: 1, name: 'Yellow-Green', oilContent: 16 },
        PURPLE: { index: 2, name: 'Purple', oilContent: 20 },
        BLACK: { index: 3, name: 'Black', oilContent: 22 }
    },

    // Alert urgency levels
    ALERT_URGENCY: {
        LOW: 'low',
        MEDIUM: 'medium',
        HIGH: 'high',
        CRITICAL: 'critical'
    },

    // Data retention periods (in days)
    DATA_RETENTION: {
        SENSOR_READINGS: 90,
        CAMERA_IMAGES: 180,
        ALERTS: 365,
        LOGS: 30
    },

    // API rate limits
    RATE_LIMITS: {
        GENERAL: {
            windowMs: 15 * 60 * 1000, // 15 minutes
            max: 100 // requests per window
        },
        AUTH: {
            windowMs: 15 * 60 * 1000,
            max: 5 // login attempts per window
        }
    },

    // Pagination defaults
    PAGINATION: {
        DEFAULT_PAGE_SIZE: 20,
        MAX_PAGE_SIZE: 100
    }
};
