"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.placeOrderSchema = void 0;
const joi_1 = __importDefault(require("joi"));
const placeOrderRequestSchema = joi_1.default.object({
    Customer_Number: joi_1.default.number().required(),
    Item_Number: joi_1.default.number().required(),
    Price: joi_1.default.number().required(),
    Qty: joi_1.default.number().required(),
    TotalPrice: joi_1.default.number().required(),
    id: joi_1.default.number().required(),
    Tax_Rate: joi_1.default.number().required(),
    Price_With_Tax: joi_1.default.number().required(),
    TotalPriceWithTax: joi_1.default.number().required(),
});
const shippingDetailsSchema = joi_1.default.object({
    method: joi_1.default.string().valid('pickup', 'delivery').required(),
    pickupTime: joi_1.default.string().allow(null, ''),
    instructions: joi_1.default.string().allow(null, ''),
    warehouseAddress: joi_1.default.string().required(),
    shippingAddress: joi_1.default.string().required(),
    selectedTimeSlot: joi_1.default.string().allow(null, '')
});
exports.placeOrderSchema = joi_1.default.object({
    orderPlayload: joi_1.default.array()
        .items(placeOrderRequestSchema)
        .min(1)
        .required(),
    Delivery_Charge: joi_1.default.number().required(),
    shippingDetails: shippingDetailsSchema.required()
});
