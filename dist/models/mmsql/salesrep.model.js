"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesRep = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class SalesRep extends sequelize_1.Model {
}
exports.SalesRep = SalesRep;
SalesRep.init({
    S_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: false
    },
    S_Desc: { type: sequelize_1.DataTypes.STRING, allowNull: true },
    Commission_Rate01: { type: sequelize_1.DataTypes.DECIMAL, allowNull: true },
    Commission_Rate02: { type: sequelize_1.DataTypes.DECIMAL, allowNull: true },
    Commission_Rate03: { type: sequelize_1.DataTypes.DECIMAL, allowNull: true },
    Commission_Rate04: { type: sequelize_1.DataTypes.DECIMAL, allowNull: true },
    Commission_Rate05: { type: sequelize_1.DataTypes.DECIMAL, allowNull: true },
    Commission_Rate06: { type: sequelize_1.DataTypes.DECIMAL, allowNull: true },
    Commission_Rate07: { type: sequelize_1.DataTypes.DECIMAL, allowNull: true },
    Commission_Rate08: { type: sequelize_1.DataTypes.DECIMAL, allowNull: true },
    Commission_Rate09: { type: sequelize_1.DataTypes.DECIMAL, allowNull: true },
    Commission_Rate10: { type: sequelize_1.DataTypes.DECIMAL, allowNull: true },
    Commission_Rate11: { type: sequelize_1.DataTypes.DECIMAL, allowNull: true },
    Commission_Rate12: { type: sequelize_1.DataTypes.DECIMAL, allowNull: true },
    Commission_Type01: { type: sequelize_1.DataTypes.STRING, allowNull: true },
    Commission_Type02: { type: sequelize_1.DataTypes.STRING, allowNull: true },
    Commission_Type03: { type: sequelize_1.DataTypes.STRING, allowNull: true },
    Commission_Type04: { type: sequelize_1.DataTypes.STRING, allowNull: true },
    Commission_Type05: { type: sequelize_1.DataTypes.STRING, allowNull: true },
    Commission_Type06: { type: sequelize_1.DataTypes.STRING, allowNull: true },
    Commission_Type07: { type: sequelize_1.DataTypes.STRING, allowNull: true },
    Commission_Type08: { type: sequelize_1.DataTypes.STRING, allowNull: true },
    Commission_Type09: { type: sequelize_1.DataTypes.STRING, allowNull: true },
    Commission_Type10: { type: sequelize_1.DataTypes.STRING, allowNull: true },
    Commission_Type11: { type: sequelize_1.DataTypes.STRING, allowNull: true },
    Commission_Type12: { type: sequelize_1.DataTypes.STRING, allowNull: true }
}, {
    sequelize: db_1.sequelize,
    tableName: 'SalesRep',
    timestamps: false
});
