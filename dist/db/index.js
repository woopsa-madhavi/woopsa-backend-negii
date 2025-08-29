"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequelize = exports.testConnections = exports.postgresSequelize = exports.mssqlSequelize = void 0;
const sequelize_1 = require("sequelize");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
// MSSQL Configuration
const dbServer = process.env.DB_SERVER;
if (!dbServer) {
    throw new Error("DB_SERVER environment variable is not defined.");
}
const [host, instanceName] = dbServer.split('\\');
exports.mssqlSequelize = new sequelize_1.Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
    dialect: "mssql",
    host,
    dialectOptions: {
        options: {
            instanceName,
            encrypt: false,
            trustServerCertificate: true,
        },
    },
    logging: false,
});
exports.sequelize = exports.mssqlSequelize;
// PostgreSQL Configuration
exports.postgresSequelize = new sequelize_1.Sequelize(process.env.POSTGRES_DB_NAME, process.env.POSTGRES_DB_USER, process.env.POSTGRES_DB_PASSWORD, {
    dialect: "postgres",
    host: process.env.POSTGRES_DB_HOST || "localhost",
    port: parseInt(process.env.POSTGRES_DB_PORT || "5432"),
    logging: false,
});
// Test connections
const testConnections = async () => {
    try {
        await exports.mssqlSequelize.authenticate();
        console.log('MSSQL Database connection has been established successfully.');
        await exports.postgresSequelize.authenticate();
        console.log('PostgreSQL Database connection has been established successfully.');
    }
    catch (error) {
        console.error('Unable to connect to the databases:', error);
    }
};
exports.testConnections = testConnections;
