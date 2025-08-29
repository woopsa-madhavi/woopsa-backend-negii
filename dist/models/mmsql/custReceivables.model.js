"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustReceivables = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class CustReceivables extends sequelize_1.Model {
}
exports.CustReceivables = CustReceivables;
CustReceivables.init({
    P_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
    },
    C_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    C_Number_Child: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    Invoice_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    AR_Type: {
        type: sequelize_1.DataTypes.STRING(1),
        allowNull: true,
    },
    AR_SubType: {
        type: sequelize_1.DataTypes.TINYINT,
        allowNull: true,
    },
    AR_POS: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: true,
    },
    AR_Date: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    AR_CheckDate: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    AR_Ref: {
        type: sequelize_1.DataTypes.STRING(15),
        allowNull: true,
    },
    AR_Amount: {
        type: sequelize_1.DataTypes.DECIMAL(19, 4),
        allowNull: true,
    },
    AR_Applied: {
        type: sequelize_1.DataTypes.DECIMAL(19, 4),
        allowNull: true,
    },
    Deposit_ID: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    Workstation_ID: {
        type: sequelize_1.DataTypes.SMALLINT,
        allowNull: true,
    },
    User_Number: {
        type: sequelize_1.DataTypes.SMALLINT,
        allowNull: true,
    },
    AR_Archived: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: true,
    },
    AR_Reconcile: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: true,
    },
    AR_Batch: {
        type: sequelize_1.DataTypes.TINYINT,
        allowNull: false,
    },
}, {
    sequelize: db_1.sequelize,
    tableName: 'Cust_Receivables',
    timestamps: false,
});
