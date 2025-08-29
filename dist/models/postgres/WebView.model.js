"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// models/SettingImages.ts
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class WebViewImage extends sequelize_1.Model {
}
WebViewImage.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    section: {
        type: sequelize_1.DataTypes.ENUM('header', 'middle', 'bottom'),
        allowNull: false,
    },
    image_url: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: false,
    },
    order: {
        type: sequelize_1.DataTypes.INTEGER,
        defaultValue: 0,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'web_view_images',
    timestamps: true,
});
exports.default = WebViewImage;
