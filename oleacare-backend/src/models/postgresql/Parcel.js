const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const Parcel = sequelize.define('Parcel', {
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
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    area_hectares: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    boundary: {
        type: DataTypes.GEOMETRY('POLYGON')
    },
    tree_count: {
        type: DataTypes.INTEGER
    },
    tree_density_per_hectare: {
        type: DataTypes.INTEGER
    },
    olive_variety: {
        type: DataTypes.STRING
    },
    planting_year: {
        type: DataTypes.INTEGER
    },
    slope_percentage: {
        type: DataTypes.DECIMAL(5, 2)
    },
    soil_type: {
        type: DataTypes.STRING
    },
    irrigation_zone: {
        type: DataTypes.STRING
    },
    notes: {
        type: DataTypes.TEXT
    }
}, {
    tableName: 'parcels',
    timestamps: true,
    underscored: true
});

module.exports = Parcel;
