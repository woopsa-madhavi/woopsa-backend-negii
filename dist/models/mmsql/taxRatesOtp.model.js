"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaxRatesOTP = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class TaxRatesOTP extends sequelize_1.Model {
}
exports.TaxRatesOTP = TaxRatesOTP;
// Initialize the model
TaxRatesOTP.init({
    myKey: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    Tax_Type: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Jurisdiction_State: {
        type: sequelize_1.DataTypes.INTEGER,
    },
    Jurisdiction_County: {
        type: sequelize_1.DataTypes.INTEGER,
    },
    Jurisdiction_City: {
        type: sequelize_1.DataTypes.INTEGER,
    },
    Tax_Description: {
        type: sequelize_1.DataTypes.STRING,
    },
    OTP_Number: {
        type: sequelize_1.DataTypes.SMALLINT,
    },
    OTP_Rate: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
    },
    OTP_Option: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    OTP_Stamp: {
        type: sequelize_1.DataTypes.INTEGER,
    },
    OTP_StampCost: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
    },
    OTP_StampsOnHand: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
        allowNull: false,
    },
    OTP_SpecialRule: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    OTP_BreakPoint: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
        allowNull: false,
    },
    OTP_Rate2: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
        allowNull: false,
    },
}, {
    sequelize: db_1.sequelize,
    modelName: 'TaxRatesOTP',
    tableName: 'TaxRates_OTP',
    timestamps: false,
});
