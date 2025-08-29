"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Token = void 0;
// models/token.model.ts
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class Token extends sequelize_1.Model {
}
exports.Token = Token;
Token.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    deviceId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'device_ids',
            key: 'id',
        },
    },
    retailerId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    token: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'tokens',
    modelName: 'Token',
    timestamps: true,
});
