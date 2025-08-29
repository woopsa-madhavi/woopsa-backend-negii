"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../../db"); // adjust path to your db config
class CustomerCart extends sequelize_1.Model {
}
CustomerCart.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    Customer_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Item_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Price: {
        type: sequelize_1.DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    Tax_Rate: {
        type: sequelize_1.DataTypes.DECIMAL(10, 2),
        defaultValue: 0,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
    TotalPriceWithTax: {
        type: sequelize_1.DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    Price_With_Tax: {
        type: sequelize_1.DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    Qty: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    TotalPrice: {
        type: sequelize_1.DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    placedBySalesPerson: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false,
    },
    salesPersonNumber: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
}, {
    sequelize: db_1.postgresSequelize,
    modelName: 'CustomerCart',
    tableName: 'customer_Cart',
    timestamps: true, // adds createdAt, updatedAt
});
exports.default = CustomerCart;
