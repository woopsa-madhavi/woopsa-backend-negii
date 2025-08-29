"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ARDefinitions = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class ARDefinitions extends sequelize_1.Model {
}
exports.ARDefinitions = ARDefinitions;
ARDefinitions.init({
    myKey: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
    },
    AR_Type: {
        type: sequelize_1.DataTypes.STRING(1),
        allowNull: true,
    },
    AR_Ref: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: true,
    },
    AR_SubType: {
        type: sequelize_1.DataTypes.TINYINT,
        allowNull: true,
    },
    AR_SubTypeRef: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: true,
    },
    GL_AccountName: {
        type: sequelize_1.DataTypes.STRING(100),
        allowNull: true,
    },
    GL_IndividualEntry: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: true,
    },
    PaymentMethod: {
        type: sequelize_1.DataTypes.STRING(20),
        allowNull: true,
    },
    CardType_ID: {
        type: sequelize_1.DataTypes.TINYINT,
        allowNull: true,
    },
}, {
    sequelize: db_1.sequelize,
    tableName: 'AR_Definitions',
    timestamps: false,
});
