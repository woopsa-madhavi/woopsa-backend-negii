"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryUPC = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db"); // update path as needed
class InventoryUPC extends sequelize_1.Model {
}
exports.InventoryUPC = InventoryUPC;
InventoryUPC.init({
    myKey: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    UPC_Number: {
        type: sequelize_1.DataTypes.STRING, // nvarchar in SQL = STRING in Sequelize
        allowNull: true,
    },
    Jurisdiction_State: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Jurisdiction_County: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Jurisdiction_City: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Item_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Status: {
        type: sequelize_1.DataTypes.TINYINT,
        allowNull: false,
    },
    Priority: {
        type: sequelize_1.DataTypes.TINYINT,
        allowNull: false,
    },
    Qty: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    sequelize: db_1.sequelize,
    tableName: 'Inventory_UPC',
    modelName: 'InventoryUPC',
    timestamps: false,
});
