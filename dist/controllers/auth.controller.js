"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const auth_service_1 = require("../businesslogic/auth.service");
const sendResponse_1 = require("../utils/sendResponse");
const constants_1 = require("../constants");
const customer_model_1 = require("../models/mmsql/customer.model");
class AuthController {
    constructor() {
        this.authService = new auth_service_1.AuthService();
    }
    async signUp(req, res) {
        const data = await this.authService.signUp(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async verifyRetailerOtp(req, res) {
        const data = await this.authService.verfiyRetailerOtp(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async login(req, res) {
        const data = await this.authService.loginUser(req.body, req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.AuthMessage.OTP_SENT);
    }
    async verfiyOtp(req, res) {
        const data = await this.authService.verfifyOpt(req.body, req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.AuthMessage.LOGIN_SUCCESS);
    }
    async test(req, res) {
        const result = await customer_model_1.Customer.findAll({
            attributes: ['C_Number', 'C_Name']
        });
        console.log(result);
        (0, sendResponse_1.sendResponse)(res, 200, true, result, constants_1.AuthMessage.LOGIN_SUCCESS);
    }
    async checkUserWareHouse(req, res) {
        const data = "test";
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async forgotPassword(req, res) {
        const data = await this.authService.forgotPassword(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.AuthMessage.FORGOT_EMAIL_SEND);
    }
    async resetPassword(req, res) {
        const data = await this.authService.resetPasswordWord(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.AuthMessage.PASSWORD_CHANGE);
    }
    async loginWithPassword(req, res) {
        const data = await this.authService.loginUserWithPassword(req.body, req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.AuthMessage.LOGIN_SUCCESS);
    }
    async verifyToken(req, res) {
        const data = await this.authService.verifyToken(req.body.token);
        if (data)
            (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
        else
            (0, sendResponse_1.sendResponse)(res, 403, false, data, constants_1.General.FAIL);
    }
    async loginSalesUser(req, res) {
        const data = await this.authService.loginSalesUser(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.AuthMessage.LOGIN_SUCCESS);
    }
    async changePassword(req, res) {
        const data = await this.authService.changePassword(req.body, req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.AuthMessage.PASSWORD_CHANGED);
    }
    async logout(req, res) {
        const data = await this.authService.logoutRetailer(req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.AuthMessage.LOGOUT_SUCCESS);
    }
    async deleteAccount(req, res) {
        const data = await this.authService.deleteAccount(req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, "Account deactivated successfully.");
    }
    async resendOtp(req, res) {
        const data = await this.authService.resendOpt(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, "OTP sent successfully.");
    }
}
exports.AuthController = AuthController;
