"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ARDeposits = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class ARDeposits extends sequelize_1.Model {
}
exports.ARDeposits = ARDeposits;
ARDeposits.init({
    Deposit_ID: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
    },
    Deposit_Date: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    Deposit_Batch: {
        type: sequelize_1.DataTypes.SMALLINT,
        allowNull: true,
    },
    Deposit_Reference: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: true,
    },
    QB_Transfer: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: true,
    },
    QB_TransferDate: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    Deposit_Deleted: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: true,
    },
    Deposit_DeleteDate: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    Deposit_DeleteUser: {
        type: sequelize_1.DataTypes.SMALLINT,
        allowNull: true,
    },
    Payment_Total: {
        type: sequelize_1.DataTypes.DECIMAL(19, 4),
        allowNull: true,
    },
    Adjustment_Total: {
        type: sequelize_1.DataTypes.DECIMAL(19, 4),
        allowNull: true,
    },
    ReturnCheck_Total: {
        type: sequelize_1.DataTypes.DECIMAL(19, 4),
        allowNull: true,
    },
}, {
    sequelize: db_1.sequelize,
    tableName: 'AR_Deposits',
    timestamps: false,
});
