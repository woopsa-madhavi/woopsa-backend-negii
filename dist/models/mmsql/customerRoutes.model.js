"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerRoute = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db"); // Adjust to your sequelize instance path
class CustomerRoute extends sequelize_1.Model {
}
exports.CustomerRoute = CustomerRoute;
// Define the model
CustomerRoute.init({
    C_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
    },
    Route_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
    },
    Stop_Number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
}, {
    sequelize: db_1.sequelize,
    tableName: 'Customer_Routes',
    modelName: 'Customer_Routes',
    timestamps: false,
});
