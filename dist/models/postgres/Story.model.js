"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Story = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class Story extends sequelize_1.Model {
}
exports.Story = Story;
Story.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    mediaUrl: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    mediaType: {
        type: sequelize_1.DataTypes.ENUM('image', 'video'),
        allowNull: false,
    },
    caption: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    expiresAt: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'stories',
    modelName: 'Story',
    timestamps: true,
});
