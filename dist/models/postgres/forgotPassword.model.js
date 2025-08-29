"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForgotPasswordToken = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db"); // Adjust the import path as needed
class ForgotPasswordToken extends sequelize_1.Model {
}
exports.ForgotPasswordToken = ForgotPasswordToken;
ForgotPasswordToken.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    token: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: false,
    },
    Customer_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    WebUser_Id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    expires_at: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
    },
    created_at: {
        type: sequelize_1.DataTypes.DATE,
        defaultValue: sequelize_1.DataTypes.NOW,
    },
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'forgot_password_tokens',
    timestamps: false,
    underscored: true,
});
