"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArDeposits = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class ArDeposits extends sequelize_1.Model {
}
exports.ArDeposits = ArDeposits;
ArDeposits.init({
    Deposit_ID: { type: sequelize_1.DataTypes.INTEGER, primaryKey: true },
    Deposit_Date: { type: sequelize_1.DataTypes.DATE },
    Deposit_Batch: { type: sequelize_1.DataTypes.SMALLINT },
    Deposit_Reference: { type: sequelize_1.DataTypes.STRING },
    QB_Transfer: { type: sequelize_1.DataTypes.BOOLEAN },
    QB_TransferDate: { type: sequelize_1.DataTypes.DATE },
    Deposit_Deleted: { type: sequelize_1.DataTypes.BOOLEAN },
    Deposit_DeleteDate: { type: sequelize_1.DataTypes.DATE },
    Deposit_DeleteUser: { type: sequelize_1.DataTypes.SMALLINT },
    Payment_Total: { type: sequelize_1.DataTypes.DECIMAL },
    Adjustment_Total: { type: sequelize_1.DataTypes.DECIMAL },
    ReturnCheck_Total: { type: sequelize_1.DataTypes.DECIMAL },
}, {
    sequelize: db_1.sequelize,
    tableName: "AR_Deposits",
    timestamps: false,
});
