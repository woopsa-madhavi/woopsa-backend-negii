"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationScheduler = void 0;
// models/NotificationScheduler.ts
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class NotificationScheduler extends sequelize_1.Model {
}
exports.NotificationScheduler = NotificationScheduler;
NotificationScheduler.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    userId: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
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
    date: {
        type: sequelize_1.DataTypes.DATEONLY,
        allowNull: false,
    },
    time: {
        type: sequelize_1.DataTypes.TIME,
        allowNull: false,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
    isExpire: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false,
    },
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'notification_schedulers',
    timestamps: true,
});
