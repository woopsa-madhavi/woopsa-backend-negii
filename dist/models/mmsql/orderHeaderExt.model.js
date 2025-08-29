"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../../db"); // Update this path as per your structure
class OrderHeaderExt extends sequelize_1.Model {
}
OrderHeaderExt.init({
    myKey: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    Order_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Order_Option: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Order_OptionValue: {
        type: sequelize_1.DataTypes.STRING, // nvarchar maps to STRING
        allowNull: true,
    },
}, {
    sequelize: db_1.sequelize, // your Sequelize MSSQL instance
    modelName: 'OrderHeaderExt',
    tableName: 'Order_Header_Ext',
    timestamps: false,
});
exports.default = OrderHeaderExt;
