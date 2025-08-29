"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Otp = void 0;
// models/otp.model.ts
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class Otp extends sequelize_1.Model {
}
exports.Otp = Otp;
Otp.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    email: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    otp: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    expiresAt: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
    },
    customerId: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    adminId: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    role: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'otps',
    modelName: 'Otp',
    timestamps: true,
});
