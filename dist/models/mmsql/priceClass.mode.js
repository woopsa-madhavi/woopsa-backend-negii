"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../../db"); // Update this path as per your structure
// Define the model
class PriceClass extends sequelize_1.Model {
}
PriceClass.init({
    Price_Class: {
        type: sequelize_1.DataTypes.SMALLINT,
        allowNull: false,
        primaryKey: true,
    },
    Class_Desc: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    MSA_Default: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    Rebate_Amount: {
        type: sequelize_1.DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    SelectionVisible: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    Allow_Price_Change: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    Allow_Price_Change_Remote: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    Sales_Category_Group: {
        type: sequelize_1.DataTypes.TINYINT,
        allowNull: false,
    },
    Product_ExpDays: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    sequelize: db_1.sequelize,
    tableName: 'Price_Classes',
    timestamps: false,
});
exports.default = PriceClass;
