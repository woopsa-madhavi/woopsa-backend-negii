"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifySalesSession = void 0;
const AppError_1 = require("../utils/AppError");
const salesSession_model_1 = __importDefault(require("../models/postgres/salesSession.model"));
const verifySalesSession = async (req, res, next) => {
    try {
        const customerNumber = req.headers['customer'];
        if (!customerNumber) {
            throw new AppError_1.AppError("Customer number is required in header", 400);
        }
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError_1.AppError("User ID not found", 400);
        }
        // Find the sales session for this user
        const salesSession = await salesSession_model_1.default.findOne({
            where: {
                userId: userId,
                currentCustomerId: parseInt(customerNumber)
            }
        });
        if (!salesSession) {
            const currentSession = await salesSession_model_1.default.findOne({
                where: {
                    userId: userId,
                }
            });
            return res.status(409).json({
                success: false,
                message: "Customer context changed. Please refresh",
                data: currentSession
            });
        }
        // If session exists and matches the customer, proceed
        next();
    }
    catch (error) {
        if (error instanceof AppError_1.AppError) {
            return res.status(error.statusCode).json({
                success: false,
                message: error.message
            });
        }
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
exports.verifySalesSession = verifySalesSession;
