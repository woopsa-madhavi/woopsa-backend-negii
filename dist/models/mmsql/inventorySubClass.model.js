"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../../db"); // adjust path as needed
// Define the model
class InventorySubclass extends sequelize_1.Model {
}
// Initialize the model
InventorySubclass.init({
    myKey: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
    },
    Price_Subclass: {
        type: sequelize_1.DataTypes.SMALLINT,
        allowNull: false,
    },
    Price_Subclass_Legacy: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    Start_Date: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
    },
    Cutoff_Date: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
    },
    UnlimitedFlag: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    Subclass_Description: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    Discount: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
        allowNull: false,
    },
    State_Abbrev: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    Jurisdiction_State: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Special_GroupID: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Off_Price: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    Apply_To_Promo: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    Off_Cost: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    Off_Before_PriceCalc: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    Ext_Line: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    Ext_Criteria: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    Retail1: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
        allowNull: false,
    },
    Retail1_Cutoff: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
    },
    Retail1_Unlimited: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    Retail2: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
        allowNull: false,
    },
    Retail2_Cutoff: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
    },
    Retail2_Unlimited: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    Retail_ID: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Promotion_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    Extended_Cummulative: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
}, {
    sequelize: db_1.sequelize,
    modelName: 'InventorySubclass',
    tableName: 'Inventory_Subclass',
    timestamps: false,
    freezeTableName: true,
});
exports.default = InventorySubclass;
