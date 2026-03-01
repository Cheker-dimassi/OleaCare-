const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const HarvestRecord = sequelize.define('HarvestRecord', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    farm_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'farms',
            key: 'id'
        }
    },
    parcel_id: {
        type: DataTypes.UUID,
        references: {
            model: 'parcels',
            key: 'id'
        }
    },
    harvest_year: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    harvest_date: {
        type: DataTypes.DATE,
        allowNull: false
    },

    // Harvest quantities
    olive_quantity_kg: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    oil_quantity_liters: {
        type: DataTypes.DECIMAL(10, 2)
    },
    oil_yield_percentage: {
        type: DataTypes.DECIMAL(5, 2) // Oil extracted / Olives harvested * 100
    },

    // Quality metrics
    oil_quality: {
        type: DataTypes.ENUM('extra_virgin', 'virgin', 'ordinary'),
        defaultValue: 'virgin'
    },
    acidity_percentage: {
        type: DataTypes.DECIMAL(4, 2)
    },

    // Economic data
    price_per_liter_tnd: {
        type: DataTypes.DECIMAL(10, 2) // Tunisian Dinar
    },
    total_revenue_tnd: {
        type: DataTypes.DECIMAL(12, 2)
    },

    // Predictions vs Actuals (for ML model improvement)
    predicted_yield_kg: {
        type: DataTypes.DECIMAL(10, 2)
    },
    predicted_oil_liters: {
        type: DataTypes.DECIMAL(10, 2)
    },
    predicted_quality: {
        type: DataTypes.ENUM('extra_virgin', 'virgin', 'ordinary')
    },
    prediction_accuracy_score: {
        type: DataTypes.DECIMAL(5, 2) // 0-100
    },

    notes: {
        type: DataTypes.TEXT
    }
}, {
    tableName: 'harvest_records',
    timestamps: true,
    underscored: true
});

module.exports = HarvestRecord;
