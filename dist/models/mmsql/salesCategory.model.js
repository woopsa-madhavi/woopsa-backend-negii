"use strict";
// src/models/mmsql/salesCategory.model.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesCategory = void 0;
const db_1 = require("../../db");
const sequelize_1 = require("sequelize");
class SalesCategory extends sequelize_1.Model {
}
exports.SalesCategory = SalesCategory;
SalesCategory.init({
    Sales_Category: {
        type: sequelize_1.DataTypes.TINYINT,
        primaryKey: true,
        allowNull: false,
    },
    Category_Desc: {
        type: sequelize_1.DataTypes.STRING(50),
        allowNull: true,
    },
    category_taxrate: {
        type: sequelize_1.DataTypes.DECIMAL(6, 3),
        allowNull: true,
    },
    Allow_Price_Change: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: true,
    },
    Allow_Price_Change_Remote: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: true,
    },
}, {
    sequelize: db_1.sequelize,
    tableName: 'Sales_Categories',
    timestamps: false,
});
exports.default = SalesCategory;
