"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RetailerProductCatalog = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
// Define the model class
class RetailerProductCatalog extends sequelize_1.Model {
}
exports.RetailerProductCatalog = RetailerProductCatalog;
// Initialize the model
RetailerProductCatalog.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
    },
    C_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    status: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
    attachment: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'RetailerProductCatalogs',
    modelName: 'RetailerProductCatalog',
    timestamps: true, // Set to true if you want createdAt / updatedAt
});
