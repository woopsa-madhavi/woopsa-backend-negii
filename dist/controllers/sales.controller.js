"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesController = void 0;
const sales_service_1 = require("../businesslogic/sales.service");
const constants_1 = require("../constants");
const sendResponse_1 = require("../utils/sendResponse");
const AppError_1 = require("../utils/AppError");
class SalesController {
    constructor() {
        this.salesService = new sales_service_1.SalesService();
    }
    async getProfile(req, res) {
        const data = await this.salesService.getProfile(req.user.id);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getOrderHistory(req, res) {
        const data = await this.salesService.getOrderHistory(Number(req.params.customerId), req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getOrderHistoryByOrderNumber(req, res) {
        const data = await this.salesService.getOrderHistoryByOrderNumber(Number(req.params.orderNumber), req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getCustomerHistory(req, res) {
        const data = await this.salesService.getOrderHistoryByOrderNumber(Number(req.params.userId), req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async placeOrder(req, res) {
        const data = await this.salesService.placeOrder(req.body, req, req.params.customerId);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getInventoryItems(req, res) {
        const data = await this.salesService.getInventoryItems(req.body, Number(req.params.customerId));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async changePassword(req, res) {
        const data = await this.salesService.changePassword(req.body, req.user.id);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.SalesMessage.PASSWORD_CHANGED);
    }
    async getCustomerList(req, res) {
        const data = await this.salesService.getCustomerList(Number(req.user.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async setSalesSession(req, res) {
        const data = await this.salesService.setSalesSession(Number(req.user.id), Number(req.params.customerId));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getCartItemById(req, res) {
        const data = await this.salesService.getCartItemById(Number(req.params.cartItemId));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getCartItem(req, res) {
        const data = await this.salesService.getCartItems(Number(req.params.customerId));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async clearCart(req, res) {
        const data = await this.salesService.clearCart(Number(req.params.customerId));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async updateCartItem(req, res) {
        const data = await this.salesService.updateCartItem(Number(req.params.cartItemId), req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async removeFromCart(req, res) {
        const data = await this.salesService.removeFromCart(Number(req.params.cartItemId));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async addToCart(req, res) {
        const cartData = {
            ...req.body,
            Customer_Number: req.params.customerId,
            Tax_Rate: req.body.Tax_Rate,
            Price_With_Tax: req.body.Price_With_Tax,
            placedBySalesPerson: true,
            salesPersonNumber: Number(req.user.id)
        };
        const data = await this.salesService.addToCart(cartData, Number(req.user.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getOrderHistoryByProductNumber(req, res) {
        const { productNumber, customerId } = req.query;
        const data = await this.salesService.getOrderHistoryByProductNumber(Number(productNumber), Number(customerId));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getCustomerListAsPerSalesRep(req, res) {
        const data = await this.salesService.getCustomerListAsPerSalesRep(Number(req.user.id), req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getCustomerOrderedProducts(req, res) {
        const data = await this.salesService.getCustomerOrderedProducts(Number(req.params.customerId), req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getOrderDeliveryStatus(req, res) {
        const data = await this.salesService.getOrderDeliveryStatus(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getBannerList(req, res) {
        const data = await this.salesService.getBannerList();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getAccountReceivablesList(req, res) {
        const data = await this.salesService.getAccountReceivablesList(req.query, Number(req.params.customerId));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async addToCartByScanner(req, res) {
        const upcNumber = typeof req.query.upcNumber === 'string' ? req.query.upcNumber : undefined;
        if (!upcNumber)
            throw new AppError_1.AppError('upcNumber is required', 400);
        const data = await this.salesService.addToCartByScanner(upcNumber, Number(req.params.customerId));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getCustomerByIdInfoInCalender(req, res) {
        const data = await this.salesService.getCustomerByIdInfoInCalender(Number(req.params.customerId));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getCustomerCalenderList(req, res) {
        const data = await this.salesService.getCustomerCalenderList(Number(req.user.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getCustomerOrderByCalenderDate(req, res) {
        const data = await this.salesService.getCustomerOrderByCalenderDate(req.query, Number(req.user.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getWareHouseProfileDetails(req, res) {
        const data = await this.salesService.getWareHouseProfileDetails();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getPdfOfOrderDetails(req, res) {
        const data = await this.salesService.getPdfOfOrderDetails(req.query, Number(req.params.customerId));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
}
exports.SalesController = SalesController;
