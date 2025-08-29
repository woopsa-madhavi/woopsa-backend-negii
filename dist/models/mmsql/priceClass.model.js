"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PriceClass = void 0;
const db_1 = require("../../db");
const sequelize_1 = require("sequelize");
class PriceClass extends sequelize_1.Model {
}
exports.PriceClass = PriceClass;
PriceClass.init({
    Price_Class: {
        type: sequelize_1.DataTypes.TINYINT,
        primaryKey: true,
        allowNull: false,
    },
    Class_Desc: {
        type: sequelize_1.DataTypes.STRING(50),
        allowNull: true,
    },
    MSA_Default: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    Rebate_Amount: {
        type: sequelize_1.DataTypes.DECIMAL(10, 2),
        allowNull: true,
    },
    SelectionVisible: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: true,
    },
    Allow_Price_Change: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: true,
    },
    Allow_Price_Change_Remote: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: true,
    },
    Sales_Category_Group: {
        type: sequelize_1.DataTypes.TINYINT,
        allowNull: false,
    },
    Product_ExpDays: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
}, {
    sequelize: db_1.sequelize,
    tableName: 'Price_Classes',
    timestamps: false,
});
