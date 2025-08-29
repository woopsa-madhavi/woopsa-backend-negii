"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupErrorHandlers = void 0;
const AppError_1 = require("./AppError");
const setupErrorHandlers = (app) => {
    // Handle 404 errors
    app.use((req, res, next) => {
        const error = new AppError_1.AppError(`Can't find ${req.originalUrl} on this server!`, 404);
        next(error);
    });
};
exports.setupErrorHandlers = setupErrorHandlers;
