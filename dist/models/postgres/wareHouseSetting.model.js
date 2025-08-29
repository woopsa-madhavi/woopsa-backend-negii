"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarehouseSetting = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class WarehouseSetting extends sequelize_1.Model {
}
exports.WarehouseSetting = WarehouseSetting;
WarehouseSetting.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    inventoryThreshold: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    emailAddress: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    cutOffTime: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    maxOrderQty: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    minOrderAmount: {
        type: sequelize_1.DataTypes.FLOAT,
        allowNull: false,
    },
    warehouseImage: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    maxOrderLimit: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 3,
    },
    chargeName: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    amount: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    enableInventoryThresholdControl: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
    showInventoryStockToSalesRep: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true,
    },
    showInventoryStockToRetailer: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
    allowOrderWithoutStockSalesRep: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
    allowOrderWithoutStockRetailer: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
    allowViewARToSalesRep: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
    allowViewARToRetailer: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
    showItemsWithoutPriceToSalesRep: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
    showItemsWithoutPriceToRetailer: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
    enableStorePickup: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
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
    showDepositCharges: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    },
}, {
    sequelize: db_1.postgresSequelize,
    modelName: 'WarehouseSetting',
    tableName: 'warehouse_settings',
    timestamps: true,
});
