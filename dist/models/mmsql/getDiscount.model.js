"use strict";
// models/getDiscount.model.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetDiscount = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class GetDiscount extends sequelize_1.Model {
}
exports.GetDiscount = GetDiscount;
GetDiscount.init({
    PID: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: false,
    },
    Item_Number: {
        type: sequelize_1.DataTypes.INTEGER,
    },
    C_Number: {
        type: sequelize_1.DataTypes.INTEGER,
    },
    Conract_Cust: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    Description: {
        type: sequelize_1.DataTypes.STRING(100),
    },
    Price1: {
        type: sequelize_1.DataTypes.DECIMAL,
    },
    Price2: {
        type: sequelize_1.DataTypes.DECIMAL,
    },
    Price3: {
        type: sequelize_1.DataTypes.DECIMAL,
    },
    Price4: {
        type: sequelize_1.DataTypes.DECIMAL,
    },
    Price5: {
        type: sequelize_1.DataTypes.DECIMAL,
    },
    Price6: {
        type: sequelize_1.DataTypes.DECIMAL,
    },
    BaseCost: {
        type: sequelize_1.DataTypes.DECIMAL,
    },
    NetCost: {
        type: sequelize_1.DataTypes.DECIMAL,
    },
    Invoice_Cost: {
        type: sequelize_1.DataTypes.DECIMAL,
    },
    Price_Class: {
        type: sequelize_1.DataTypes.SMALLINT,
    },
    Price_Level: {
        type: sequelize_1.DataTypes.INTEGER,
    },
    Price_Adjustment: {
        type: sequelize_1.DataTypes.DECIMAL,
    },
    Price_Adj_Pct: {
        type: sequelize_1.DataTypes.BOOLEAN,
    },
    Adj_Price: {
        type: sequelize_1.DataTypes.DECIMAL,
    },
    Contract_Option: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    Contract_OptionVal: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    Contract_Values: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    Contract_Price: {
        type: sequelize_1.DataTypes.DECIMAL,
    },
    Sub_Discount: {
        type: sequelize_1.DataTypes.DECIMAL,
    },
    CommanAllowance: {
        type: sequelize_1.DataTypes.DECIMAL,
    },
    CommanAllowanceType: {
        type: sequelize_1.DataTypes.STRING(1),
    },
    CommanPrice: {
        type: sequelize_1.DataTypes.DECIMAL,
    },
    hasApplyCommanPrice: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
    },
    Idj_Startdate: {
        type: sequelize_1.DataTypes.DATE,
    },
    Idj_Enddate: {
        type: sequelize_1.DataTypes.DATE,
    },
    Perpetual: {
        type: sequelize_1.DataTypes.BOOLEAN,
    },
    Retail1: {
        type: sequelize_1.DataTypes.DECIMAL,
    },
    Subclass_Startdate: {
        type: sequelize_1.DataTypes.DATE,
    },
    Subclass_Enddate: {
        type: sequelize_1.DataTypes.DATE,
    },
    UnlimitedFlag: {
        type: sequelize_1.DataTypes.BOOLEAN,
    },
    Order_Source: {
        type: sequelize_1.DataTypes.STRING,
    },
    Source_Description: {
        type: sequelize_1.DataTypes.STRING,
    },
}, {
    sequelize: db_1.sequelize,
    tableName: 'GetDiscount',
    modelName: 'GetDiscount',
    timestamps: false,
    freezeTableName: true,
});
