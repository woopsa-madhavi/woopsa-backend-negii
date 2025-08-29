"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeliveryCharge = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db"); // Adjust to your sequelize instance path
class DeliveryCharge extends sequelize_1.Model {
}
exports.DeliveryCharge = DeliveryCharge;
DeliveryCharge.init({
    Del_ID: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    Del_Level: {
        type: sequelize_1.DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    Del_Amount: {
        type: sequelize_1.DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    Del_Default: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    Del_Code: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Del_Description: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    Del_Options: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    Special_GroupID: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    sequelize: db_1.sequelize,
    modelName: 'DeliveryCharge',
    tableName: 'Delivery_Charge',
    timestamps: false,
});
