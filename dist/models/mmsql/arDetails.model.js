"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ARDetails = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class ARDetails extends sequelize_1.Model {
}
exports.ARDetails = ARDetails;
ARDetails.init({
    myKey: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
    },
    P_Number_AppliedFrom: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    P_Number_AppliedTo: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    Applied_Amount: {
        type: sequelize_1.DataTypes.DECIMAL(19, 4),
        allowNull: true,
    },
    Control_Time: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    UserNumber: {
        type: sequelize_1.DataTypes.SMALLINT,
        allowNull: true,
    },
}, {
    sequelize: db_1.sequelize,
    tableName: "AR_Details",
    modelName: 'AR_Details',
    timestamps: false,
});
