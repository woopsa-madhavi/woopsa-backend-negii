"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Link = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
// Define the model
class Link extends sequelize_1.Model {
}
exports.Link = Link;
// Initialize
Link.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    status: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
    logo: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
    url: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'Links',
    modelName: 'Link',
    timestamps: true,
});
