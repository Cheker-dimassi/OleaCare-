const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const Farm = sequelize.define('Farm', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    owner_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        }
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    location: {
        type: DataTypes.GEOMETRY('POINT'),
        allowNull: false
    },
    address: {
        type: DataTypes.TEXT
    },
    region: {
        type: DataTypes.STRING // e.g., "Sfax", "Sousse", "Mahdia"
    },
    total_area_hectares: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    olive_variety: {
        type: DataTypes.STRING // e.g., "Chemlali", "Chetoui"
    },
    tree_count: {
        type: DataTypes.INTEGER
    },
    planting_year: {
        type: DataTypes.INTEGER
    },
    irrigation_system: {
        type: DataTypes.ENUM('drip', 'sprinkler', 'flood', 'none'),
        defaultValue: 'none'
    },
    soil_type: {
        type: DataTypes.STRING
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    tableName: 'farms',
    timestamps: true,
    underscored: true
});

module.exports = Farm;
