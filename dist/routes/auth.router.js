"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const validation_middleware_1 = require("../middlewares/validation.middleware");
const auth_validation_1 = require("../validations/auth.validation");
const catchAsync_1 = require("../utils/catchAsync");
const auth_controller_1 = require("../controllers/auth.controller");
const verifyToken_middleware_1 = __importDefault(require("../middlewares/verifyToken.middleware"));
const router = (0, express_1.Router)();
const authController = new auth_controller_1.AuthController();
router.post('/signup', (0, validation_middleware_1.validateRequest)(auth_validation_1.signUpValidation), (0, catchAsync_1.catchAsync)(authController.signUp.bind(authController)));
router.post('/verifyRetailerOtp', (0, catchAsync_1.catchAsync)(authController.verifyRetailerOtp.bind(authController)));
router.post('/login', (0, validation_middleware_1.validateRequest)(auth_validation_1.loginSchema), (0, catchAsync_1.catchAsync)(authController.login.bind(authController)));
router.post('/loginWithPassword', (0, validation_middleware_1.validateRequest)(auth_validation_1.loginPasswrodSchema), (0, catchAsync_1.catchAsync)(authController.loginWithPassword.bind(authController)));
router.post('/verify', (0, validation_middleware_1.validateRequest)(auth_validation_1.verifyOtpSchema), (0, catchAsync_1.catchAsync)(authController.verfiyOtp.bind(authController)));
router.post('/checkUserWareHouse', (0, validation_middleware_1.validateRequest)(auth_validation_1.checkUserWareHouseSchema), (0, catchAsync_1.catchAsync)(authController.checkUserWareHouse.bind(authController)));
router.post('/forgotPassword', (0, validation_middleware_1.validateRequest)(auth_validation_1.forgotPasswordSchema), (0, catchAsync_1.catchAsync)(authController.forgotPassword.bind(authController)));
router.post('/resetPassword', (0, validation_middleware_1.validateRequest)(auth_validation_1.resetPasswordSchema), (0, catchAsync_1.catchAsync)(authController.resetPassword.bind(authController)));
router.post('/verifyToken', (0, catchAsync_1.catchAsync)(authController.verifyToken.bind(authController)));
router.post('/resendOtp', (0, catchAsync_1.catchAsync)(authController.resendOtp.bind(authController)));
// sales person login
router.post('/salesLogin', (0, validation_middleware_1.validateRequest)(auth_validation_1.loginSalesSchema), (0, catchAsync_1.catchAsync)(authController.loginSalesUser.bind(authController)));
router.post('/changePassword', verifyToken_middleware_1.default, (0, validation_middleware_1.validateRequest)(auth_validation_1.changePasswordSchema), (0, catchAsync_1.catchAsync)(authController.changePassword.bind(authController)));
router.post('/logout', verifyToken_middleware_1.default, (0, catchAsync_1.catchAsync)(authController.logout.bind(authController)));
router.delete('/deleteAccount', verifyToken_middleware_1.default, (0, catchAsync_1.catchAsync)(authController.deleteAccount.bind(authController)));
exports.default = router;
