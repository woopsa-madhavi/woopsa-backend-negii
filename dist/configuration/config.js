"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.config = {
    azureConnectionString: process.env.AZURE_STORAGE_CONNECTION_STRING || "",
    hostURL: process.env.AZURE_STORAGE_CONNECTION_STRING || "",
    masterImageUrl: process.env.AZURE_STORAGE_CONNECTION_STRING || "",
    productFolder: "product_image",
    containerName: "product-images"
};
