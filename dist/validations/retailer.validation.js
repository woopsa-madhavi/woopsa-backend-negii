"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.addToCartMultiScannerValidation = exports.getRetailerProductCatalogsQuerySchema = exports.updateRetailerProductCatalogSchema = exports.createRetailerProductCatalogSchema = exports.createSupportTicketValidation = exports.cartItemIdValidation = exports.updateCartItemValidation = exports.addToCartValidation = void 0;
const joi_1 = __importDefault(require("joi"));
exports.addToCartValidation = joi_1.default.object({
    Item_Number: joi_1.default.number().required().messages({
        'number.base': 'Item number must be a number',
        'any.required': 'Item number is required'
    }),
    Price: joi_1.default.number().positive().precision(2).required().messages({
        'number.base': 'Price must be a number',
        'number.positive': 'Price must be positive',
        'number.precision': 'Price can have maximum 2 decimal places',
        'any.required': 'Price is required'
    }),
    Qty: joi_1.default.number().integer().positive().required().messages({
        'number.base': 'Quantity must be a number',
        'number.integer': 'Quantity must be an integer',
        'number.positive': 'Quantity must be positive',
        'any.required': 'Quantity is required'
    }),
    TotalPrice: joi_1.default.number().positive().precision(2).required().messages({
        'number.base': 'Total price must be a number',
        'number.positive': 'Total price must be positive',
        'number.precision': 'Total price can have maximum 2 decimal places',
        'any.required': 'Total price is required'
    }),
    Tax_Rate: joi_1.default.number().required().messages({
        'number.base': 'Tax rate must be a number',
        'number.positive': 'Tax rate must be positive',
        'number.precision': 'Tax rate can have maximum 2 decimal places',
        'any.required': 'Tax rate is required'
    }),
    TotalPriceWithTax: joi_1.default.number().positive().precision(2).required().messages({
        'number.base': 'Total price with tax must be a number',
        'number.positive': 'Total price with tax must be positive',
        'number.precision': 'Total price with tax can have maximum 2 decimal places',
        'any.required': 'Total price with tax is required'
    }),
    Price_With_Tax: joi_1.default.number().positive().precision(2).required().messages({
        'number.base': 'Price with tax must be a number',
        'number.positive': 'Price with tax must be positive',
        'number.precision': 'Price with tax can have maximum 2 decimal places',
        'any.required': 'Price with tax is required'
    })
});
exports.updateCartItemValidation = joi_1.default.object({
    Qty: joi_1.default.number().integer().positive().optional().messages({
        'number.base': 'Quantity must be a number',
        'number.integer': 'Quantity must be an integer',
        'number.positive': 'Quantity must be positive'
    }),
    Price: joi_1.default.number().positive().precision(2).optional().messages({
        'number.base': 'Price must be a number',
        'number.positive': 'Price must be positive',
        'number.precision': 'Price can have maximum 2 decimal places'
    }),
    TotalPrice: joi_1.default.number().positive().precision(2).optional().messages({
        'number.base': 'Total price must be a number',
        'number.positive': 'Total price must be positive',
        'number.precision': 'Total price can have maximum 2 decimal places'
    }),
    TotalPriceWithTax: joi_1.default.number().positive().precision(2).required().messages({
        'number.base': 'Total price with tax must be a number',
        'number.positive': 'Total price with tax must be positive',
        'number.precision': 'Total price with tax can have maximum 2 decimal places',
        'any.required': 'Total price with tax is required'
    }),
    Tax_Rate: joi_1.default.number().required().messages({
        'number.base': 'Tax rate must be a number',
        'number.positive': 'Tax rate must be positive',
        'number.precision': 'Tax rate can have maximum 2 decimal places',
        'any.required': 'Tax rate is required'
    }),
    Price_With_Tax: joi_1.default.number().positive().precision(2).required().messages({
        'number.base': 'Price with tax must be a number',
        'number.positive': 'Price with tax must be positive',
        'number.precision': 'Price with tax can have maximum 2 decimal places',
        'any.required': 'Price with tax is required'
    })
}).min(1).messages({
    'object.min': 'At least one field must be provided for update'
});
exports.cartItemIdValidation = joi_1.default.object({
    id: joi_1.default.number().integer().positive().required().messages({
        'number.base': 'Cart item ID must be a number',
        'number.integer': 'Cart item ID must be an integer',
        'number.positive': 'Cart item ID must be positive',
        'any.required': 'Cart item ID is required'
    })
});
exports.createSupportTicketValidation = joi_1.default.object({
    subject: joi_1.default.string().required().messages({
        'string.empty': 'Subject is required',
        'any.required': 'Subject is required'
    }),
    description: joi_1.default.string().required().messages({
        'string.empty': 'Description is required',
        'any.required': 'Description is required'
    }),
    contactNumber: joi_1.default.string().required().messages({
        'string.empty': 'Contact number is required',
        'any.required': 'Contact number is required'
    })
});
// RetailerProductCatalog validation schemas
exports.createRetailerProductCatalogSchema = joi_1.default.object({
    name: joi_1.default.string().trim().required().messages({
        'string.base': 'Name must be a string.',
        'string.empty': 'Name cannot be empty.',
        'any.required': 'Name is required.',
    }),
    description: joi_1.default.string().trim().optional().allow('').messages({
        'string.base': 'Description must be a string.',
    }),
    attachment: joi_1.default.string().trim().optional().allow('').messages({
        'string.base': 'Attachment must be a string.',
    }),
});
exports.updateRetailerProductCatalogSchema = joi_1.default.object({
    name: joi_1.default.string().trim().optional().messages({
        'string.base': 'Name must be a string.',
        'string.empty': 'Name cannot be empty.',
    }),
    description: joi_1.default.string().trim().optional().allow('').messages({
        'string.base': 'Description must be a string.',
    }),
    attachment: joi_1.default.string().trim().optional().allow('').messages({
        'string.base': 'Attachment must be a string.',
    }),
});
exports.getRetailerProductCatalogsQuerySchema = joi_1.default.object({
    page: joi_1.default.number().integer().min(1).default(1).messages({
        'number.base': 'Page must be a number.',
        'number.integer': 'Page must be an integer.',
        'number.min': 'Page must be at least 1.',
    }),
    limit: joi_1.default.number().integer().min(1).max(100).default(10).messages({
        'number.base': 'Limit must be a number.',
        'number.integer': 'Limit must be an integer.',
        'number.min': 'Limit must be at least 1.',
        'number.max': 'Limit cannot exceed 100.',
    }),
    search: joi_1.default.string().trim().optional().allow('').messages({
        'string.base': 'Search must be a string.',
    }),
    isActive: joi_1.default.boolean().optional().messages({
        'boolean.base': 'isActive must be a boolean.',
    }),
    status: joi_1.default.string().trim().optional().allow('').messages({
        'string.base': 'Status must be a string.',
    }),
});
exports.addToCartMultiScannerValidation = joi_1.default.object({
    upcNumbers: joi_1.default.string().trim().optional().allow('').messages({
        'string.base': 'UPC numbers must be a string.',
    }),
    isMultiple: joi_1.default.boolean().optional().messages({
        'boolean.base': 'isMultiple must be a boolean.',
    }),
    arrayOfUpc: joi_1.default.array().items(joi_1.default.string().trim()).optional().messages({
        'array.base': 'Array of UPCs must be an array.',
    }),
});
