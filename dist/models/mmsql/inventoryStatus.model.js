"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../../db"); // Adjust your path
class InventoryStatus extends sequelize_1.Model {
}
InventoryStatus.init({
    InventoryID: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
    },
    Item_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false
    },
    Code: {
        type: sequelize_1.DataTypes.INTEGER
    },
    Jurisdiction_State: {
        type: sequelize_1.DataTypes.INTEGER
    },
    Jurisdiction_County: {
        type: sequelize_1.DataTypes.INTEGER
    },
    Jurisdiction_City: {
        type: sequelize_1.DataTypes.INTEGER
    },
    Inventory_OnHand: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4) // Adjust precision as needed
    },
    Inventory_UnitsOnHand: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4)
    },
    LocationID: {
        type: sequelize_1.DataTypes.INTEGER
    },
    InventoryGroupID: {
        type: sequelize_1.DataTypes.INTEGER
    },
    Date_Received: {
        type: sequelize_1.DataTypes.DATEONLY
    },
    IsReturn: {
        type: sequelize_1.DataTypes.BOOLEAN
    },
    STAMP_Qty: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4)
    },
    UserName: {
        type: sequelize_1.DataTypes.STRING
    },
    ModifyDate: {
        type: sequelize_1.DataTypes.DATE
    },
    ActionType: {
        type: sequelize_1.DataTypes.STRING
    }
}, {
    sequelize: db_1.mssqlSequelize,
    tableName: 'Inventory_Status',
    timestamps: false
});
exports.default = InventoryStatus;
