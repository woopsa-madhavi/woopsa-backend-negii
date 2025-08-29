"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const AppError_1 = require("../utils/AppError");
const logger_1 = __importDefault(require("../utils/logger"));
// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
    logger_1.default.error('Uncaught Exception', error);
    // Give the logger time to write the error before exiting
    setTimeout(() => {
        process.exit(1);
    }, 1000);
});
// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
    if (reason instanceof Error) {
        logger_1.default.error('Unhandled Rejection', reason);
    }
    else {
        logger_1.default.error('Unhandled Rejection', new Error(String(reason)));
    }
});
const errorHandler = (err, req, res, next) => {
    console.log(err, 'tje erro');
    // Log the error first
    logger_1.default.error('Error occurred:', err);
    // Default error response
    let statusCode = 500;
    let status = 'error';
    let message = 'Something went wrong!';
    if (err instanceof AppError_1.AppError) {
        statusCode = err.statusCode;
        status = err.status;
        message = err.message;
    }
    else if (err.name === 'ValidationError') {
        statusCode = 400;
        status = 'fail';
        message = err.message;
    }
    else if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
        statusCode = 400;
        status = 'fail';
        message = err.message;
    }
    // Send the response
    res.status(statusCode).json({
        success: false,
        status,
        message,
        timestamp: new Date().toISOString()
    });
};
exports.errorHandler = errorHandler;
