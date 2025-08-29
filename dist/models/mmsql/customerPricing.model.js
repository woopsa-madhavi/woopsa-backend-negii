"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../../db"); // adjust to your project structure
// Sequelize model definition
class CustPricing extends sequelize_1.Model {
}
// Initialize the model
CustPricing.init({
    myKey: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
    },
    C_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Price_Class: {
        type: sequelize_1.DataTypes.SMALLINT,
        allowNull: false,
    },
    Price_Level: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Price_Adjustment: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
        allowNull: false,
        defaultValue: 0,
    },
    Price_Adj_Pct: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    },
    Retail_Level: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    RetailAmount: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
        allowNull: false,
        defaultValue: 0,
    },
    Price: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
        allowNull: false,
        defaultValue: 0,
    },
}, {
    sequelize: db_1.sequelize,
    modelName: 'CustPricing',
    tableName: 'Cust_Pricing',
    timestamps: false,
    freezeTableName: true,
});
exports.default = CustPricing;
