"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Distributor = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class Distributor extends sequelize_1.Model {
}
exports.Distributor = Distributor;
Distributor.init({
    PM_ID: {
        type: sequelize_1.DataTypes.STRING,
        primaryKey: true,
        allowNull: false,
        field: 'PM_ID',
    },
    RJR_Whole_ID: sequelize_1.DataTypes.STRING,
    RJR_Ship_ID: sequelize_1.DataTypes.STRING,
    RJR_Descriptor: sequelize_1.DataTypes.STRING,
    D_Name: sequelize_1.DataTypes.STRING,
    D_Addr1: sequelize_1.DataTypes.STRING,
    D_Addr2: sequelize_1.DataTypes.STRING,
    D_City: sequelize_1.DataTypes.STRING,
    D_State: sequelize_1.DataTypes.STRING,
    D_Zip: sequelize_1.DataTypes.STRING,
    D_Lcontact: sequelize_1.DataTypes.STRING,
    D_Fcontact: sequelize_1.DataTypes.STRING,
    D_Phone: sequelize_1.DataTypes.STRING,
    D_Fax: sequelize_1.DataTypes.STRING,
    D_Logo: sequelize_1.DataTypes.STRING,
    ClientID: sequelize_1.DataTypes.INTEGER,
    PO_ShipTo1: sequelize_1.DataTypes.STRING,
    PO_ShipTo2: sequelize_1.DataTypes.STRING,
    PO_ShipTo3: sequelize_1.DataTypes.STRING,
    PO_ShipTo4: sequelize_1.DataTypes.STRING,
    PO_BillTo1: sequelize_1.DataTypes.STRING,
    PO_BillTo2: sequelize_1.DataTypes.STRING,
    PO_BillTo3: sequelize_1.DataTypes.STRING,
    PO_BillTo4: sequelize_1.DataTypes.STRING,
    D_Email: sequelize_1.DataTypes.STRING,
    D_OtherName: sequelize_1.DataTypes.STRING,
    D_OtherAddr1: sequelize_1.DataTypes.STRING,
    D_OtherAddr2: sequelize_1.DataTypes.STRING,
    D_OtherCity: sequelize_1.DataTypes.STRING,
    D_OtherState: sequelize_1.DataTypes.STRING,
    D_OtherZip: sequelize_1.DataTypes.STRING,
    D_OtherPhone: sequelize_1.DataTypes.STRING,
    D_OtherFax: sequelize_1.DataTypes.STRING
}, {
    sequelize: db_1.sequelize,
    tableName: 'Distributor',
    timestamps: false
});
