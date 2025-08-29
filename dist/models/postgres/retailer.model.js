"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Retailer = void 0;
// models/retailer.model.ts
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class Retailer extends sequelize_1.Model {
}
exports.Retailer = Retailer;
Retailer.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    Customer_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        unique: true,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
    isAllow: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false,
    },
    role: {
        type: sequelize_1.DataTypes.STRING,
        defaultValue: 'retailer',
        allowNull: true,
    },
    password: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
    },
    maxOrderLimit: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        defaultValue: null,
    },
    todayOrderCount: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
    },
    minOrderAmount: {
        type: sequelize_1.DataTypes.FLOAT,
        allowNull: true,
        defaultValue: null,
    },
    enableMaxOrderQtyControl: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
    enableMinOrderAmountControl: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'retailers',
    modelName: 'Retailer',
    timestamps: true,
});
