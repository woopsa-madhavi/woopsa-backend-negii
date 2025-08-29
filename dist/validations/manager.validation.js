"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getWebViewsQuerySchema = exports.updateWebViewSchema = exports.createWebViewSchema = exports.getStoriesQuerySchema = exports.updateStorySchema = exports.createStorySchema = exports.getLinksQuerySchema = exports.updateLinkSchema = exports.createLinkSchema = exports.getNotificationSchedulerSchema = exports.updateNotificationSchedulerSchema = exports.createNotificationSchedulerSchema = exports.updateItemLimitSchema = exports.createItemLimitSchema = exports.homeSettingsSchema = exports.updateWarehouseSettingSchema = exports.roleUdatePermissionRequestSchema = exports.rolePermissionRequestSchema = exports.createUserSchema = exports.saasValidationBannerSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.saasValidationBannerSchema = joi_1.default.object({
    UpcNumber: joi_1.default.string()
        .required()
        .messages({
        'string.base': 'UPC number must be a string.',
        'any.required': 'UPC number is required.',
    }),
    Description: joi_1.default.string()
        .required()
        .messages({
        'string.base': 'Description must be a string.',
    }),
    ValidTill: joi_1.default.date()
        .required()
        .messages({
        'date.base': 'Valid till must be a valid date.',
        'any.required': 'Valid till date is required.',
    }),
    UploadedBy: joi_1.default.number()
        .required()
        .messages({
        'number.base': 'Uploaded by must be a number.',
        'any.required': 'Uploaded by is required.',
    }),
    UploadedAt: joi_1.default.date()
        .required()
        .messages({
        'date.base': 'Uploaded at must be a valid date.',
        'any.required': 'Uploaded at is required.',
    }),
    Keyword: joi_1.default.string()
        .optional()
        .messages({
        'string.base': 'Keyword must be a string.',
    }),
    ItemNumber: joi_1.default.number()
        .optional()
        .messages({
        'number.base': 'Item number must be a number.',
    }),
});
// validations/users.validation.ts
exports.createUserSchema = joi_1.default.object({
    userNumber: joi_1.default.number().required().messages({
        'any.required': 'User is required',
        'string.empty': 'User cannot be empty',
    }),
    salesRepNumber: joi_1.default.number().required().messages({
        'any.required': 'SalesRep is required',
        'string.empty': 'SalesRep cannot be empty',
    }),
    firstName: joi_1.default.string().required().messages({
        'any.required': 'firstName is required',
        'string.empty': 'firstName cannot be empty',
    }),
    lastName: joi_1.default.string().required().messages({
        'any.required': 'lastName is required',
        'string.empty': 'lastName cannot be empty',
    }),
    role: joi_1.default.string().required().valid('epik', 'sales', 'driver').messages({
        'any.required': 'role is required',
        'string.empty': 'role cannot be empty',
    }),
    email: joi_1.default.string().email().required().messages({
        'string.email': 'email must be a valid email address',
        'any.required': 'email is required',
    }),
});
// validations/rolePermissionRequest.validation.ts
exports.rolePermissionRequestSchema = joi_1.default.object({
    userId: joi_1.default.number().required().messages({
        'any.required': 'userId is required',
        'number.base': 'userId must be a number',
    }),
    permissions: joi_1.default.array()
        .items(joi_1.default.object({
        module: joi_1.default.string().trim().required().messages({
            'any.required': 'module is required',
        }),
        add: joi_1.default.boolean().optional(),
        edit: joi_1.default.boolean().optional(),
        delete: joi_1.default.boolean().optional(),
        view: joi_1.default.boolean().optional(),
        path: joi_1.default.string()
            .trim()
    }))
        .min(1)
        .required()
        .messages({
        'array.base': 'permissions must be an array',
        'array.min': 'at least one permission is required',
        'any.required': 'permissions array is required',
    }),
});
exports.roleUdatePermissionRequestSchema = joi_1.default.object({
    userId: joi_1.default.number().required().messages({
        'any.required': 'userId is required',
        'number.base': 'userId must be a number',
    }),
    permissions: joi_1.default.array()
        .items(joi_1.default.object({
        module: joi_1.default.string().trim().required().messages({
            'any.required': 'module is required',
        }),
        add: joi_1.default.boolean().optional(),
        edit: joi_1.default.boolean().optional(),
        delete: joi_1.default.boolean().optional(),
        view: joi_1.default.boolean().optional(),
        path: joi_1.default.string().required(),
        id: joi_1.default.number().required(),
    }))
        .min(1)
        .required()
        .messages({
        'array.base': 'permissions must be an array',
        'array.min': 'at least one permission is required',
        'any.required': 'permissions array is required',
    }),
});
exports.updateWarehouseSettingSchema = joi_1.default.object({
    // Basic Settings
    inventoryThreshold: joi_1.default.number().min(0).required().messages({
        'number.base': 'Inventory threshold must be a number',
        'number.min': 'Inventory threshold cannot be negative',
        'any.required': 'Inventory threshold is required',
    }),
    emailAddress: joi_1.default.string().email().required().messages({
        'string.email': 'Email must be a valid email address',
        'any.required': 'Email address is required',
    }),
    cutOffTime: joi_1.default.string().required().messages({
        'string.base': 'Cut-off time must be a string',
        'any.required': 'Cut-off time is required',
    }),
    maxOrderQty: joi_1.default.number().min(0).required().messages({
        'number.base': 'Max order quantity must be a number',
        'number.min': 'Max order quantity cannot be negative',
        'any.required': 'Max order quantity is required',
    }),
    minOrderAmount: joi_1.default.number().min(0).required().messages({
        'number.base': 'Min order amount must be a number',
        'number.min': 'Min order amount cannot be negative',
        'any.required': 'Min order amount is required',
    }),
    // Flags for Sales Rep
    showInventoryStockToSalesRep: joi_1.default.boolean().required(),
    allowOrderWithoutStockSalesRep: joi_1.default.boolean().required(),
    allowViewARToSalesRep: joi_1.default.boolean().required(),
    showItemsWithoutPriceToSalesRep: joi_1.default.boolean().required(),
    // Flags for Retailer
    showInventoryStockToRetailer: joi_1.default.boolean().required(),
    allowOrderWithoutStockRetailer: joi_1.default.boolean().required(),
    allowViewARToRetailer: joi_1.default.boolean().required(),
    showItemsWithoutPriceToRetailer: joi_1.default.boolean().required(),
    // Controls & Features
    enableStorePickup: joi_1.default.boolean().required(),
    enableMaxOrderQtyControl: joi_1.default.boolean().required(),
    enableMinOrderAmountControl: joi_1.default.boolean().required(),
    showDepositCharges: joi_1.default.boolean().required(),
});
exports.homeSettingsSchema = joi_1.default.object({
    showMostSale: joi_1.default.boolean().required().messages({
        'any.required': 'Show most sale is required',
    }),
    showAsPerCustomer: joi_1.default.boolean().required().messages({
        'any.required': 'Show as per customer is required',
    }),
    promotedItems: joi_1.default.array(),
    showPromotedItems: joi_1.default.boolean().required().messages({
        'any.required': 'Show promoted items is required',
    }),
    maxPromotedItems: joi_1.default.number().required().messages({
        'any.required': 'Max promoted items is required',
    }),
    showCustomerHistory: joi_1.default.boolean().required().messages({
        'any.required': 'Show customer history is required',
    }),
});
// ItemLimit validation schemas
exports.createItemLimitSchema = joi_1.default.object({
    Item_Number: joi_1.default.number().required().messages({
        'string.base': 'Item number must be a string',
        'any.required': 'Item number is required',
    }),
    QtyLimit: joi_1.default.number().min(1).required().messages({
        'number.base': 'Quantity limit must be a number',
        'number.min': 'Quantity limit must be at least 1',
        'any.required': 'Quantity limit is required',
    }),
});
exports.updateItemLimitSchema = joi_1.default.object({
    Item_Number: joi_1.default.number().optional().messages({
        'string.base': 'Item number must be a string',
    }),
    QtyLimit: joi_1.default.number().min(1).optional().messages({
        'number.base': 'Quantity limit must be a number',
        'number.min': 'Quantity limit must be at least 1',
    }),
});
// NotificationScheduler validation schemas
exports.createNotificationSchedulerSchema = joi_1.default.object({
    userId: joi_1.default.array().items(joi_1.default.number().integer().positive()).min(1).required().messages({
        'array.base': 'User IDs must be an array',
        'array.min': 'At least one user ID is required',
        'any.required': 'User IDs are required',
        'number.base': 'User ID must be a number',
        'number.integer': 'User ID must be an integer',
        'number.positive': 'User ID must be positive'
    }),
    title: joi_1.default.string().trim().min(1).max(255).required().messages({
        'string.base': 'Title must be a string',
        'string.empty': 'Title cannot be empty',
        'string.min': 'Title must be at least 1 character long',
        'string.max': 'Title cannot exceed 255 characters',
        'any.required': 'Title is required'
    }),
    description: joi_1.default.string().trim().min(1).required().messages({
        'string.base': 'Description must be a string',
        'string.empty': 'Description cannot be empty',
        'string.min': 'Description must be at least 1 character long',
        'any.required': 'Description is required'
    }),
    date: joi_1.default.date().required().messages({
        'date.base': 'Date must be a valid date',
        'date.format': 'Date must be in ISO format (YYYY-MM-DD)',
        'date.min': 'Date cannot be in the past',
        'any.required': 'Date is required'
    }),
    time: joi_1.default.string().required().messages({
        'string.base': 'Time must be a string',
        'string.pattern.base': 'Time must be in HH:MM:SS format',
        'any.required': 'Time is required'
    }),
    isActive: joi_1.default.boolean().default(true).messages({
        'boolean.base': 'isActive must be a boolean'
    })
});
exports.updateNotificationSchedulerSchema = joi_1.default.object({
    userId: joi_1.default.array().items(joi_1.default.number().integer().positive()).min(1).optional().messages({
        'array.base': 'User IDs must be an array',
        'array.min': 'At least one user ID is required',
        'number.base': 'User ID must be a number',
        'number.integer': 'User ID must be an integer',
        'number.positive': 'User ID must be positive'
    }),
    title: joi_1.default.string().trim().min(1).max(255).optional().messages({
        'string.base': 'Title must be a string',
        'string.empty': 'Title cannot be empty',
        'string.min': 'Title must be at least 1 character long',
        'string.max': 'Title cannot exceed 255 characters'
    }),
    description: joi_1.default.string().trim().min(1).optional().messages({
        'string.base': 'Description must be a string',
        'string.empty': 'Description cannot be empty',
        'string.min': 'Description must be at least 1 character long'
    }),
    date: joi_1.default.date().optional().messages({
        'date.base': 'Date must be a valid date',
        'date.format': 'Date must be in ISO format (YYYY-MM-DD)',
        'date.min': 'Date cannot be in the past'
    }),
    time: joi_1.default.string().optional().messages({
        'string.base': 'Time must be a string',
        'string.pattern.base': 'Time must be in HH:MM:SS format'
    }),
    isActive: joi_1.default.boolean().optional().messages({
        'boolean.base': 'isActive must be a boolean'
    }),
    isExpire: joi_1.default.boolean().optional().messages({
        'boolean.base': 'isExpire must be a boolean'
    })
});
exports.getNotificationSchedulerSchema = joi_1.default.object({
    page: joi_1.default.number().integer().min(1).default(1).messages({
        'number.base': 'Page must be a number',
        'number.integer': 'Page must be an integer',
        'number.min': 'Page must be at least 1'
    }),
    limit: joi_1.default.number().integer().min(1).max(100).default(10).messages({
        'number.base': 'Limit must be a number',
        'number.integer': 'Limit must be an integer',
        'number.min': 'Limit must be at least 1',
        'number.max': 'Limit cannot exceed 100'
    }),
    search: joi_1.default.string().trim().optional().messages({
        'string.base': 'Search must be a string'
    }),
    isActive: joi_1.default.boolean().optional().messages({
        'boolean.base': 'isActive must be a boolean'
    }),
    isExpire: joi_1.default.boolean().optional().messages({
        'boolean.base': 'isExpire must be a boolean'
    }),
    date: joi_1.default.date().iso().optional().messages({
        'date.base': 'Date must be a valid date',
        'date.format': 'Date must be in ISO format (YYYY-MM-DD)'
    })
});
// Link validation schemas
exports.createLinkSchema = joi_1.default.object({
    name: joi_1.default.string().trim().required().messages({
        'string.base': 'Name must be a string.',
        'string.empty': 'Name cannot be empty.',
        'any.required': 'Name is required.',
    }),
    description: joi_1.default.string().trim().optional().allow('').messages({
        'string.base': 'Description must be a string.',
    }),
    url: joi_1.default.string().uri().required().messages({
        'string.base': 'URL must be a string.',
        'string.empty': 'URL cannot be empty.',
        'string.uri': 'URL must be a valid URL.',
        'any.required': 'URL is required.',
    }),
});
exports.updateLinkSchema = joi_1.default.object({
    name: joi_1.default.string().trim().optional().messages({
        'string.base': 'Name must be a string.',
        'string.empty': 'Name cannot be empty.',
    }),
    description: joi_1.default.string().trim().optional().allow('').messages({
        'string.base': 'Description must be a string.',
    }),
    file: joi_1.default.string().trim().optional().allow('').messages({
        'string.base': 'File must be a string.',
    }),
    logo: joi_1.default.string().trim().optional().allow('').messages({
        'string.base': 'Logo must be a string.',
    }),
    isActive: joi_1.default.boolean().optional().messages({
        'boolean.base': 'isActive must be a boolean.',
    }),
    url: joi_1.default.string().uri().optional().messages({
        'string.base': 'URL must be a string.',
        'string.empty': 'URL cannot be empty.',
        'string.uri': 'URL must be a valid URL.',
    }),
});
exports.getLinksQuerySchema = joi_1.default.object({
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
});
// Story validation schemas
exports.createStorySchema = joi_1.default.object({
    mediaType: joi_1.default.string().valid('image', 'video').required().messages({
        'string.base': 'Media type must be a string.',
        'any.only': 'Media type must be either "image" or "video".',
        'any.required': 'Media type is required.',
    }),
    media: joi_1.default.string().trim().optional().allow('', null).messages({
        'string.base': 'Media must be a string.',
        'string.empty': 'Media cannot be empty.',
    }),
    caption: joi_1.default.string().trim().optional().allow('').messages({
        'string.base': 'Caption must be a string.',
    }),
});
exports.updateStorySchema = joi_1.default.object({
    mediaType: joi_1.default.string().valid('image', 'video').optional().messages({
        'string.base': 'Media type must be a string.',
        'any.only': 'Media type must be either "image" or "video".',
    }),
    caption: joi_1.default.string().trim().optional().allow('').messages({
        'string.base': 'Caption must be a string.',
    }),
    expiresAt: joi_1.default.date().iso().optional().messages({
        'date.base': 'Expires at must be a valid date.',
        'date.format': 'Expires at must be in ISO format (YYYY-MM-DDTHH:mm:ss.sssZ).',
    }),
    isActive: joi_1.default.boolean().optional().messages({
        'boolean.base': 'isActive must be a boolean.',
    }),
});
exports.getStoriesQuerySchema = joi_1.default.object({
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
    mediaType: joi_1.default.string().valid('image', 'video').optional().messages({
        'string.base': 'Media type must be a string.',
        'any.only': 'Media type must be either "image" or "video".',
    }),
});
// WebView validation schemas
exports.createWebViewSchema = joi_1.default.object({
    section: joi_1.default.string().valid('header', 'middle', 'bottom').required().messages({
        'string.base': 'Section must be a string.',
        'any.only': 'Section must be either "header", "middle", or "bottom".',
        'any.required': 'Section is required.',
    })
});
exports.updateWebViewSchema = joi_1.default.object({
    section: joi_1.default.string().valid('header', 'middle', 'bottom').optional().messages({
        'string.base': 'Section must be a string.',
        'any.only': 'Section must be either "header", "middle", or "bottom".',
    }),
    order: joi_1.default.number().integer().min(0).optional().messages({
        'number.base': 'Order must be a number.',
        'number.integer': 'Order must be an integer.',
        'number.min': 'Order must be at least 0.',
    }),
});
exports.getWebViewsQuerySchema = joi_1.default.object({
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
    section: joi_1.default.string().valid('header', 'middle', 'bottom').optional().messages({
        'string.base': 'Section must be a string.',
        'any.only': 'Section must be either "header", "middle", or "bottom".',
    }),
    groupBySection: joi_1.default.boolean().optional().default(false).messages({
        'boolean.base': 'groupBySection must be a boolean.',
    }),
});
