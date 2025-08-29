"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Notifications = void 0;
// models/Notification.ts
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class Notifications extends sequelize_1.Model {
}
exports.Notifications = Notifications;
Notifications.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    userNumber: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    title: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: false,
    },
    isRead: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'notifications',
    timestamps: true,
});
