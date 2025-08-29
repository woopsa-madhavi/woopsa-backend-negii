"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
// Define the model
class CustAuthorized extends sequelize_1.Model {
}
// Initialize the model
CustAuthorized.init({
    C_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
    },
    Item_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
    },
    Item_Value: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
        allowNull: false,
        defaultValue: 0,
    },
    Item_Retail: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
        allowNull: false,
        defaultValue: 0,
    },
    Item_Option: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
    },
}, {
    sequelize: db_1.sequelize,
    modelName: 'CustAuthorized',
    tableName: 'Cust_Authorized',
    timestamps: false,
    freezeTableName: true,
});
exports.default = CustAuthorized;
