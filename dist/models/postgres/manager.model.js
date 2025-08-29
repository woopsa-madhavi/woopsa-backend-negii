"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Manager = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db"); // update path as per your setup
class Manager extends sequelize_1.Model {
}
exports.Manager = Manager;
// Sequelize model definition
Manager.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    managerId: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'manager',
    modelName: 'Manager',
    timestamps: true,
});
