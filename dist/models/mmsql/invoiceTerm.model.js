"use strict";
// src/models/Terms.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.Terms = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db"); // Adjust path based on your project structure
class Terms extends sequelize_1.Model {
}
exports.Terms = Terms;
Terms.init({
    TermsCode: {
        type: sequelize_1.DataTypes.SMALLINT,
        primaryKey: true,
        allowNull: false,
        autoIncrement: false, // adjust if needed
    },
    Terms: {
        type: sequelize_1.DataTypes.STRING(20),
        allowNull: false,
    },
    DaysUntilDue: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    TermsType: {
        type: sequelize_1.DataTypes.SMALLINT,
        allowNull: true,
    },
}, {
    sequelize: db_1.sequelize,
    tableName: 'Invoice_Terms ', // 👈 Replace with actual table name
    timestamps: false,
});
