"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// models/Setting.ts
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class Setting extends sequelize_1.Model {
}
Setting.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    salesRep: {
        type: sequelize_1.DataTypes.JSONB,
        defaultValue: {
            showStock: true,
            allowOrderInventoryUnAvaible: true,
            viewAccountReceivable: true,
            showWithOutPrice: false,
        },
    },
    itemGlobal: {
        type: sequelize_1.DataTypes.JSONB,
        defaultValue: {
            InventoryThreshold: 10,
            maxOrderLimit: 100,
            MiniMumOrderAmount: 1,
        },
    },
    retailer: {
        type: sequelize_1.DataTypes.JSONB,
        defaultValue: {
            showStock: true,
            allowOrderInventoryUnAvaible: true,
            showWithOutPrice: false,
        },
    },
    warehouseProfile: {
        type: sequelize_1.DataTypes.JSONB,
        defaultValue: {
            cutOffTime: '17:00:00',
            storePickup: false,
            allowShipping: true,
            timeSlots: [
                {
                    day: 'Monday',
                    timeSlots: []
                },
                { day: 'Tuesday', timeSlots: [] },
                { day: 'Wednesday', timeSlots: [] },
                { day: 'Thursday', timeSlots: [] },
                { day: 'Friday', timeSlots: [] },
                { day: 'Saturday', timeSlots: [] },
                { day: 'Sunday', timeSlots: [] }
            ]
        },
    },
    warehouseImage: {
        type: sequelize_1.DataTypes.STRING,
        defaultValue: '',
    },
}, {
    sequelize: db_1.postgresSequelize,
    modelName: 'Setting',
    tableName: 'settings',
    timestamps: false,
});
exports.default = Setting;
