"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.warehouseProfileSchema = exports.retailerSchema = exports.itemGlobalSchema = exports.salesRepSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.salesRepSchema = joi_1.default.object({
    salesRep: joi_1.default.object({
        showStock: joi_1.default.boolean(),
        allowOrderInventoryUnAvaible: joi_1.default.boolean(),
        viewAccountReceivable: joi_1.default.boolean(),
        showWithOutPrice: joi_1.default.boolean(),
    }).required(),
});
exports.itemGlobalSchema = joi_1.default.object({
    itemGlobal: joi_1.default.object({
        InventoryThreshold: joi_1.default.number().integer().min(0),
        maxOrderLimit: joi_1.default.number().integer().min(0),
        MiniMumOrderAmount: joi_1.default.number().integer().min(0),
    }).required(),
});
exports.retailerSchema = joi_1.default.object({
    retailer: joi_1.default.object({
        showStock: joi_1.default.boolean(),
        allowOrderInventoryUnAvaible: joi_1.default.boolean(),
        showWithOutPrice: joi_1.default.boolean(),
    }).required(),
});
exports.warehouseProfileSchema = joi_1.default.object({
    warehouseProfile: joi_1.default.object({
        cutOffTime: joi_1.default.string(),
        storePickup: joi_1.default.boolean(),
        allowShipping: joi_1.default.boolean(),
        timeSlots: joi_1.default.array().items(joi_1.default.object({
            day: joi_1.default.string()
                .valid('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday')
                .required(),
            timeSlots: joi_1.default.array().items(joi_1.default.object({
                startTime: joi_1.default.string()
                    .pattern(/^([01]\d|2[0-3]):[0-5]\d$/)
                    .required(),
                endTime: joi_1.default.string()
                    .pattern(/^([01]\d|2[0-3]):[0-5]\d$/)
                    .required()
            })).required()
        })).optional()
    }).required(),
});
