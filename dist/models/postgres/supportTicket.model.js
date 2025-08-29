"use strict";
// src/models/SupportTicket.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupportTicket = exports.TicketStatus = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
var TicketStatus;
(function (TicketStatus) {
    TicketStatus["Open"] = "open";
    TicketStatus["InProgress"] = "inProgress";
    TicketStatus["OnHold"] = "onHold";
    TicketStatus["Resolved"] = "resolved";
    TicketStatus["Archived"] = "archived";
})(TicketStatus || (exports.TicketStatus = TicketStatus = {}));
class SupportTicket extends sequelize_1.Model {
}
exports.SupportTicket = SupportTicket;
SupportTicket.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    subject: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    contactNumber: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    description: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    attachment: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    completeNote: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    C_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    status: {
        type: sequelize_1.DataTypes.ENUM(...Object.values(TicketStatus)),
        allowNull: false,
        defaultValue: TicketStatus.Open,
    },
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'Support_Tickets',
    timestamps: true, // createdAt and updatedAt
});
