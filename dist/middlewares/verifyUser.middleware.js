"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const constants_1 = require("../constants");
const sendResponse_1 = require("../utils/sendResponse");
const token_model_1 = require("../models/postgres/token.model");
const verifyRole = (...allowedRoles) => {
    return async (req, res, next) => {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return (0, sendResponse_1.sendResponse)(res, 401, false, null, constants_1.AuthMessage.TOKEN_MISSING);
        }
        const token = authHeader.split(" ")[1];
        try {
            const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
            console.log(decoded, 'decoded');
            if (!allowedRoles.includes(decoded.role)) {
                return (0, sendResponse_1.sendResponse)(res, 403, false, null, constants_1.AuthMessage.UNAUTHORIZE);
            }
            if (decoded.role === 'retailer') {
                const tokenRecord = await token_model_1.Token.findOne({
                    where: { token },
                });
                if (!tokenRecord) {
                    return (0, sendResponse_1.sendResponse)(res, 403, false, null, constants_1.AuthMessage.INVALID_TOKEN);
                }
            }
            req.user = decoded;
            next();
        }
        catch (error) {
            return (0, sendResponse_1.sendResponse)(res, 401, false, null, constants_1.AuthMessage.INVALID_TOKEN);
        }
    };
};
exports.default = verifyRole;
