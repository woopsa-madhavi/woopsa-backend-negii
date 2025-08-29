"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OptionDefsValues = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class OptionDefsValues extends sequelize_1.Model {
}
exports.OptionDefsValues = OptionDefsValues;
OptionDefsValues.init({
    myKey: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: false, // If it's not auto-increment
    },
    ID_Number: {
        type: sequelize_1.DataTypes.INTEGER,
    },
    Option_Value: {
        type: sequelize_1.DataTypes.STRING, // nvarchar maps to STRING
        allowNull: false,
    },
    Description: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
}, {
    sequelize: db_1.sequelize,
    tableName: 'Option_Defs_Values',
    timestamps: false,
});
