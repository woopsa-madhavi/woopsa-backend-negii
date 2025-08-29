"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequest = void 0;
const logger_1 = __importDefault(require("../utils/logger"));
const validateRequest = (schema) => {
    return async (req, res, next) => {
        try {
            const value = await schema.validateAsync(req.body, {
                abortEarly: false,
                stripUnknown: true
            });
            req.body = value;
            next();
        }
        catch (error) {
            const errors = error.details.map((detail) => ({
                message: detail.message.replace(/"/g, "")
            }));
            logger_1.default.error('Validation Error', {
                error: error.message,
                validationErrors: errors,
                requestBody: req.body,
                endpoint: req.originalUrl,
                method: req.method
            });
            res.status(400).json({
                success: false,
                error: 'Validation Error',
                details: errors
            });
        }
    };
};
exports.validateRequest = validateRequest;
