"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemLimit = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
// Define the model class
class ItemLimit extends sequelize_1.Model {
}
exports.ItemLimit = ItemLimit;
// Initialize the model
ItemLimit.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
        allowNull: true
    },
    Item_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
    },
    QtyLimit: {
        type: sequelize_1.DataTypes.INTEGER,
        defaultValue: 0,
    }
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'ItemLimits',
    modelName: 'ItemLimit',
    timestamps: false,
});
