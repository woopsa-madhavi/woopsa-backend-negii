"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadProductImageSchema = exports.updateUserSchema = exports.createUserSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.createUserSchema = joi_1.default.object({
    username: joi_1.default.string()
        .alphanum()
        .min(3)
        .max(30)
        .required()
        .messages({
        'string.empty': 'Username is required',
        'string.min': 'Username must be at least 3 characters long',
        'string.max': 'Username cannot exceed 30 characters',
        'string.alphanum': 'Username can only contain alphanumeric characters'
    }),
    email: joi_1.default.string()
        .email()
        .required()
        .messages({
        'string.empty': 'Email is required',
        'string.email': 'Please provide a valid email address'
    }),
    password: joi_1.default.string()
        .pattern(new RegExp('^[a-zA-Z0-9]{3,30}$'))
        .required()
        .messages({
        'string.empty': 'Password is required',
        'string.pattern.base': 'Password must be between 3 and 30 characters and can only contain letters and numbers'
    })
});
exports.updateUserSchema = joi_1.default.object({
    username: joi_1.default.string()
        .alphanum()
        .min(3)
        .max(30)
        .messages({
        'string.min': 'Username must be at least 3 characters long',
        'string.max': 'Username cannot exceed 30 characters',
        'string.alphanum': 'Username can only contain alphanumeric characters'
    }),
    email: joi_1.default.string()
        .email()
        .messages({
        'string.email': 'Please provide a valid email address'
    }),
    password: joi_1.default.string()
        .pattern(new RegExp('^[a-zA-Z0-9]{3,30}$'))
        .messages({
        'string.pattern.base': 'Password must be between 3 and 30 characters and can only contain letters and numbers'
    })
});
exports.uploadProductImageSchema = joi_1.default.object({
    product_number: joi_1.default.number().required(),
    isAllow: joi_1.default.boolean().optional(),
});
