"use strict";
// models/user.model.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebUsers = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class WebUsers extends sequelize_1.Model {
}
exports.WebUsers = WebUsers;
WebUsers.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    email: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    status: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true, // ✅ Added default value for status
    },
    firstName: {
        type: sequelize_1.DataTypes.STRING, // ✅ Fixed from DataTypes.NUMBER
        allowNull: false,
    },
    lastName: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    role: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
        defaultValue: 'user',
        validate: {
            isIn: [['epik', 'sales', 'driver']], // include 'user' if it's used as default
        },
    },
    userNumber: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    salesRepNumber: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    password: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
}, {
    sequelize: db_1.postgresSequelize,
    modelName: 'Users',
    tableName: 'users',
    timestamps: true,
});
