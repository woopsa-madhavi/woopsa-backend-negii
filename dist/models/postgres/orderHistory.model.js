"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderHistory = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db"); // adjust as per your setup
class OrderHistory extends sequelize_1.Model {
}
exports.OrderHistory = OrderHistory;
OrderHistory.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    C_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Order_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    order_Source: {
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
    tableName: 'order_histories',
    timestamps: true,
});
