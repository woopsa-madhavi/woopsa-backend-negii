"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class InventorySpecials extends sequelize_1.Model {
}
InventorySpecials.init({
    myKey: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
    },
    Item_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    GroupSpecial_Type: {
        type: sequelize_1.DataTypes.TINYINT,
    },
    Sales_Category: {
        type: sequelize_1.DataTypes.TINYINT,
    },
    Price_Class: {
        type: sequelize_1.DataTypes.SMALLINT,
    },
    Item_GroupID: {
        type: sequelize_1.DataTypes.SMALLINT,
    },
    Brand_ID: {
        type: sequelize_1.DataTypes.SMALLINT,
    },
    Start_Date: {
        type: sequelize_1.DataTypes.DATE,
    },
    End_Date: {
        type: sequelize_1.DataTypes.DATE,
    },
    Price: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
    },
    Allowance: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
    },
    AllowanceType: {
        type: sequelize_1.DataTypes.STRING, // nvarchar → STRING
    },
    Units_Limit: {
        type: sequelize_1.DataTypes.INTEGER,
    },
    Perpetual: {
        type: sequelize_1.DataTypes.BOOLEAN,
    },
    Special_GroupID: {
        type: sequelize_1.DataTypes.INTEGER,
    },
    Promo_Number: {
        type: sequelize_1.DataTypes.INTEGER,
    },
    Special_Message: {
        type: sequelize_1.DataTypes.STRING, // nvarchar → STRING
    },
    Points: {
        type: sequelize_1.DataTypes.INTEGER,
    },
    Promo_Active: {
        type: sequelize_1.DataTypes.BOOLEAN,
    },
    Order_Source: {
        type: sequelize_1.DataTypes.TINYINT,
    },
    MultiPackReqQty: {
        type: sequelize_1.DataTypes.INTEGER,
    },
    MultiPackReqQtyType: {
        type: sequelize_1.DataTypes.SMALLINT,
    },
    MultiPackAllowance: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
    },
    MultiPackPCT: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
    },
    MultiPackPrice: {
        type: sequelize_1.DataTypes.DECIMAL(18, 4),
    },
    ExtLine: {
        type: sequelize_1.DataTypes.BOOLEAN,
    }
}, {
    sequelize: db_1.sequelize,
    tableName: 'Inventory_Specials',
    timestamps: false, // No createdAt/updatedAt
});
exports.default = InventorySpecials;
