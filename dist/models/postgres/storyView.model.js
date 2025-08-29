"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StoryView = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class StoryView extends sequelize_1.Model {
}
exports.StoryView = StoryView;
StoryView.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    storyId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    viewerId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    viewedAt: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize_1.DataTypes.NOW,
    },
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'story_views',
    modelName: 'StoryView',
    timestamps: true,
    indexes: [
        {
            unique: true,
            fields: ['storyId', 'viewerId'],
        },
    ],
});
