"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RetailerDevice = void 0;
// models/device-id.model.ts
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class RetailerDevice extends sequelize_1.Model {
}
exports.RetailerDevice = RetailerDevice;
RetailerDevice.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    deviceToken: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
    customerNumber: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    sessionActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
    deviceId: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    deviceName: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    deviceType: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    isAllow: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false,
    },
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'device_ids',
    modelName: 'RetailerDevice',
    timestamps: true,
});
