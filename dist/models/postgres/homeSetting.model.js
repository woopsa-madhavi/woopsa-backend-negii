"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class HomeSettings extends sequelize_1.Model {
}
HomeSettings.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    promotedItems: {
        type: sequelize_1.DataTypes.JSONB,
        defaultValue: [],
    },
    showMostSale: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
    showAsPerCustomer: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false,
    },
    showCustomerHistory: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false,
    },
    showPromotedItems: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false,
    },
    maxPromotedItems: {
        type: sequelize_1.DataTypes.INTEGER,
        defaultValue: 0,
    }
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'home_settings',
    modelName: 'HomeSettings',
    timestamps: true,
});
exports.default = HomeSettings;
