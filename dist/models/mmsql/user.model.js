"use strict";
// models/users.model.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.Users = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db"); // adjust the import path as needed
class Users extends sequelize_1.Model {
}
exports.Users = Users;
Users.init({
    UserNumber: {
        type: sequelize_1.DataTypes.SMALLINT,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
    },
    UserID: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    UserName: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    UserPassword: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    UserGroup: {
        type: sequelize_1.DataTypes.SMALLINT,
        allowNull: true,
    },
    UserIsPicker: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    UserIsChecker: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    UserIsAdmin: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    UserIsEpickAdmin: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    UserIsActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
}, {
    sequelize: db_1.sequelize,
    modelName: 'Users',
    tableName: 'Users',
    timestamps: false,
});
