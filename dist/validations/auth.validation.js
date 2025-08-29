"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signUpValidation = exports.changePasswordSchema = exports.resetPasswordSchema = exports.forgotPasswordSchema = exports.checkUserWareHouseSchema = exports.verifyOtpSchema = exports.loginPasswrodSchema = exports.loginSchema = exports.loginSalesSchema = exports.verifySignupOtpSchema = exports.signupSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.signupSchema = joi_1.default.object({
    customerNumber: joi_1.default.number().required().messages({
        "number.base": "Customer Number must be a number",
        "any.required": "Customer Number is required"
    })
});
exports.verifySignupOtpSchema = joi_1.default.object({
    customerNumber: joi_1.default.number().required().messages({
        "number.base": "Customer Number must be a number",
        "any.required": "Customer Number is required"
    }),
    otp: joi_1.default.string().length(4).required().messages({
        "string.empty": "OTP is required",
        "string.length": "OTP must be 4 digits"
    })
});
exports.loginSalesSchema = joi_1.default.object({
    email: joi_1.default.string().email().required().messages({
        "string.empty": "Email is required",
        "any.required": "Email is required",
        "string.email": "Email must be a valid email address"
    }),
    password: joi_1.default.string().required().messages({
        "string.empty": "Password is required",
        "any.required": "Password is required"
    }),
});
exports.loginSchema = joi_1.default.object({
    email_phone: joi_1.default.string().email().required().messages({
        "string.empty": "Email is required",
        "any.required": "Email is required",
        "string.email": "Email must be a valid email address"
    }),
    deviceToken: joi_1.default.string().optional().allow('', null).messages({
        "string.empty": "Device Token is optional",
        "any.required": "Device Token is optional",
    })
});
exports.loginPasswrodSchema = joi_1.default.object({
    email_phone: joi_1.default.string().email().required().messages({
        "string.empty": "Email is required",
        "any.required": "Email is required",
        "string.email": "Email must be a valid email address"
    }),
    password: joi_1.default.string().required().messages({
        "string.empty": "Password is required",
    })
});
exports.verifyOtpSchema = joi_1.default.object({
    email_phone: joi_1.default.string().required().messages({
        "string.empty": "Either email or phoneNumber is required",
        "any.required": "Either email or phoneNumber is required",
    }),
    otp: joi_1.default.string().required().messages({
        "string.empty": "password is required",
        "any.required": "password is required",
    }),
});
exports.checkUserWareHouseSchema = joi_1.default.object({
    wareHouseId: joi_1.default.string().required().messages({
        "string.empty": "warehouse id is required",
        "any.required": "warehouse id is required",
    }),
});
exports.forgotPasswordSchema = joi_1.default.object({
    email: joi_1.default.string().required().messages({
        "string.empty": " email is required",
        "any.required": " email is required",
    })
});
exports.resetPasswordSchema = joi_1.default.object({
    token: joi_1.default.string().required().messages({
        "string.empty": "Token is required",
        "any.required": "Token is required",
    }),
    newPassword: joi_1.default.string().required().messages({
        "string.empty": "New password is required",
        "any.required": "New password is required",
    }),
});
exports.changePasswordSchema = joi_1.default.object({
    old_password: joi_1.default.string().required().messages({
        "string.empty": "Current password is required",
        "any.required": "Current password is required",
    }),
    new_password: joi_1.default.string().required().messages({
        "string.empty": "New password is required",
        "any.required": "New password is required",
    }),
    confirm_password: joi_1.default.string()
        .required()
        .valid(joi_1.default.ref("new_password"))
        .messages({
        "any.only": "Confirm password must match new password",
        "string.empty": "Confirm password is required",
        "any.required": "Confirm password is required",
    }),
});
// validations/signup.validation.ts
exports.signUpValidation = joi_1.default.object({
    account_number: joi_1.default.number()
        .required()
        .messages({
        'number.base': 'Account number must be a number',
        'number.empty': 'Account number cannot be empty',
        'any.required': 'Account number is required',
    }),
});
