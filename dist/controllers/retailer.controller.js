"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RetailerController = void 0;
const constants_1 = require("../constants");
const sendResponse_1 = require("../utils/sendResponse");
const retailer_service_1 = require("../businesslogic/retailer.service");
class RetailerController {
    constructor() {
        this.retailerService = new retailer_service_1.RetailerService();
    }
    async getProfile(req, res) {
        const data = await this.retailerService.getProfile(req.user.id);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getNewItems(req, res) {
        const data = await this.retailerService.getNewItems(req.user);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getInventoryItems(req, res) {
        const data = await this.retailerService.getInventoryItems(req.body, req.user);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getDeliveryCharge(req, res) {
        const data = await this.retailerService.getDeliveryCharge(req.user.id);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getAllInventoryData(req, res) {
        const data = await this.retailerService.getAllInventoryData();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getBannerData(req, res) {
        const data = await this.retailerService.getBannerData();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getProductData(req, res) {
        const data = await this.retailerService.getProductData(req.body.ids);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getBannerList(req, res) {
        const data = await this.retailerService.getBannerList();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.BANNER_LIST_SUCCESFULLY);
    }
    // Cart CRUD Controller Methods
    async addToCart(req, res) {
        const cartData = {
            ...req.body,
            Customer_Number: req.user.id,
            Tax_Rate: req.body.Tax_Rate,
            Price_With_Tax: req.body.Price_With_Tax,
        };
        const data = await this.retailerService.addToCart(cartData);
        (0, sendResponse_1.sendResponse)(res, 201, true, data, "Item added to cart successfully");
    }
    async getCartItems(req, res) {
        const data = await this.retailerService.getCartItems(req.user.id);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async updateCartItem(req, res) {
        const { id } = req.params;
        const data = await this.retailerService.updateCartItem(Number(id), req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, "Cart item updated successfully");
    }
    async removeFromCart(req, res) {
        const { id } = req.params;
        const data = await this.retailerService.removeFromCart(Number(id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, data.message);
    }
    async clearCart(req, res) {
        const data = await this.retailerService.clearCart(req.user.id);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, data.message);
    }
    async getCartItemById(req, res) {
        const { id } = req.params;
        const data = await this.retailerService.getCartItemById(Number(id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getCartSummary(req, res) {
        const data = await this.retailerService.getCartSummary(req.user.id);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getWareHouseProfileDetails(req, res) {
        const data = await this.retailerService.getWareHouseProfileDetails();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async placeOrder(req, res) {
        const data = await this.retailerService.placeOrder(req.body, req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getOrderHistoryByProductNumber(req, res) {
        const data = await this.retailerService.getOrderHistoryByProductNumber(Number(req.params.id), req.user.id);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getOrderHistory(req, res) {
        const data = await this.retailerService.getOrderHistory(req.user.id, req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getOrderHistoryByOrderNumber(req, res) {
        const data = await this.retailerService.getOrderHistoryByOrderNumber(Number(req.params.id), req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getAccountReceivablesList(req, res) {
        const data = await this.retailerService.getAccountReceivablesList(req.query, req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.FETCH_AR_LIST_SUCCESS);
    }
    async getOrderedProducts(req, res) {
        const data = await this.retailerService.getOrderedProducts(req.user.id, req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getOrderDeliveryStatus(req, res) {
        const data = await this.retailerService.getOrderDeliveryStatus(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async addToCartByScanner(req, res) {
        const data = await this.retailerService.addToCartByScanner(req.params.id, req.user.id);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async addToCartMultiScanner(req, res) {
        const data = await this.retailerService.addToCartMultiScanner(req.body, req.user.id);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    // notification
    async getNotificationList(req, res) {
        const data = await this.retailerService.getNotificationList(req.user.id.toString());
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async readAllNotification(req, res) {
        const data = await this.retailerService.readAllNotification(req.user.id.toString());
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async readNotification(req, res) {
        const data = await this.retailerService.readNotification(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async deleteNotification(req, res) {
        const data = await this.retailerService.deleteNotification(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async deleteAllNotification(req, res) {
        const data = await this.retailerService.deleteAllNotification(req.user.id.toString());
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async putFcmToken(req, res) {
        const data = await this.retailerService.putFcmToken(Number(req.user.deviceId), req.body.fcmToken);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async createSupportTicket(req, res) {
        const data = await this.retailerService.createSupportTicket(req.body, req.user.id, req.file);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getSupportTicket(req, res) {
        const data = await this.retailerService.getSupportTicket(req.user.id, req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getPdfOfOrderDetails(req, res) {
        try {
            const { orderNumber, hasPrice, orientation } = req.query;
            if (!orderNumber) {
                return (0, sendResponse_1.sendResponse)(res, 400, false, null, "Order number is required");
            }
            const result = await this.retailerService.getPdfOfOrderDetails({
                orderNumber: Number(orderNumber),
                hasPrice: hasPrice === 'true',
                orientation: orientation || 'landscape'
            }, req.user.id);
            // Always return JSON response with the data
            (0, sendResponse_1.sendResponse)(res, 200, true, result.data, "Order details retrieved successfully");
        }
        catch (error) {
            (0, sendResponse_1.sendResponse)(res, 500, false, null, error.message || "Error retrieving order details");
        }
    }
    // RetailerProductCatalog CRUD controller methods
    async createRetailerProductCatalog(req, res) {
        const data = await this.retailerService.createRetailerProductCatalog(req.body, req);
        (0, sendResponse_1.sendResponse)(res, 201, true, data, constants_1.Manager.RETAILER_PRODUCT_CATALOG_CREATED_SUCCESSFULLY);
    }
    async getRetailerProductCatalogById(req, res) {
        const data = await this.retailerService.getRetailerProductCatalogById(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.RETAILER_PRODUCT_CATALOG_FETCHED_SUCCESSFULLY);
    }
    async getAllRetailerProductCatalogs(req, res) {
        const data = await this.retailerService.getAllRetailerProductCatalogs(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.RETAILER_PRODUCT_CATALOG_LIST_FETCHED_SUCCESSFULLY);
    }
    async updateRetailerProductCatalog(req, res) {
        const data = await this.retailerService.updateRetailerProductCatalog(Number(req.params.id), req.body, req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.RETAILER_PRODUCT_CATALOG_UPDATED_SUCCESSFULLY);
    }
    async deleteRetailerProductCatalog(req, res) {
        const data = await this.retailerService.deleteRetailerProductCatalog(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.RETAILER_PRODUCT_CATALOG_DELETED_SUCCESSFULLY);
    }
    async toggleRetailerProductCatalogStatus(req, res) {
        const data = await this.retailerService.toggleRetailerProductCatalogStatus(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.RETAILER_PRODUCT_CATALOG_STATUS_TOGGLED_SUCCESSFULLY);
    }
    async getLinks(req, res) {
        const data = await this.retailerService.getLinks();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    // story
    async getAllStory(req, res) {
        const data = await this.retailerService.getAllStory(req.query, req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async viewStory(req, res) {
        const data = await this.retailerService.viewStory(Number(req.params.id), req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
}
exports.RetailerController = RetailerController;
