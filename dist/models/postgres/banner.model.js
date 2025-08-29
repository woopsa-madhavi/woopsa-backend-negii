"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
// Model definition
class Banner extends sequelize_1.Model {
}
// Initialize the model
Banner.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
    status: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
    bannerTitle: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    bannerDescription: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    image_url: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    inventors: {
        type: sequelize_1.DataTypes.JSONB,
        allowNull: true, // set false if required
    },
    startDate: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    endDate: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'banners',
    modelName: 'Banner',
    timestamps: true,
});
exports.default = Banner;
