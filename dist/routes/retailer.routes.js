"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const retailer_controller_1 = require("../controllers/retailer.controller");
const verifyUser_middleware_1 = __importDefault(require("../middlewares/verifyUser.middleware"));
const validation_middleware_1 = require("../middlewares/validation.middleware");
const request_body_interface_1 = require("../interfaces/request.body.interface");
const catchAsync_1 = require("../utils/catchAsync");
const retailer_validation_1 = require("../validations/retailer.validation");
const order_validation_1 = require("../validations/order.validation");
const upload_middleware_1 = require("../middlewares/upload.middleware");
const router = (0, express_1.Router)();
const retailerController = new retailer_controller_1.RetailerController();
router.get('/getNewItems', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getNewItems.bind(retailerController)));
router.post('/getInventory', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getInventoryItems.bind(retailerController)));
router.get('/getAllInventoryData', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getAllInventoryData.bind(retailerController)));
router.get('/profile', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getProfile.bind(retailerController)));
// router.get('/deliveryCharge',catchAsync(retailerController.getDeliveryCharge.bind(retailerController)));
router.get('/deliveryCharge', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getDeliveryCharge.bind(retailerController)));
router.get('/getBannerData', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getBannerData.bind(retailerController)));
router.post('/getProductData', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getProductData.bind(retailerController)));
router.get('/getBannerList', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getBannerList.bind(retailerController)));
router.get('/accountReceivables', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getAccountReceivablesList.bind(retailerController)));
// Cart CRUD Routes
router.post('/cart/add', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, validation_middleware_1.validateRequest)(retailer_validation_1.addToCartValidation), (0, catchAsync_1.catchAsync)(retailerController.addToCart.bind(retailerController)));
router.get('/cart/items', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getCartItems.bind(retailerController)));
router.put('/cart/items/:id', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, validation_middleware_1.validateRequest)(retailer_validation_1.updateCartItemValidation), (0, catchAsync_1.catchAsync)(retailerController.updateCartItem.bind(retailerController)));
router.delete('/cart/items/:id', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.removeFromCart.bind(retailerController)));
router.delete('/cart/clear', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.clearCart.bind(retailerController)));
router.get('/cart/items/:id', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getCartItemById.bind(retailerController)));
router.get('/cart/summary', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getCartSummary.bind(retailerController)));
router.get('/warehouseProfile', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getWareHouseProfileDetails.bind(retailerController)));
router.post('/placeOrder', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, validation_middleware_1.validateRequest)(order_validation_1.placeOrderSchema), (0, catchAsync_1.catchAsync)(retailerController.placeOrder.bind(retailerController)));
router.get('/orderHistoryByProductNumber/:id', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getOrderHistoryByProductNumber.bind(retailerController)));
router.get('/orderHistory', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getOrderHistory.bind(retailerController)));
router.get('/orderHistoryByOrderNumber/:id', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getOrderHistoryByOrderNumber.bind(retailerController)));
router.post('/orderedProducts', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.
    getOrderedProducts.bind(retailerController)));
router.get('/orderDeliveryStatus/:id', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getOrderDeliveryStatus.bind(retailerController)));
router.get('/addCartByScanner/:id', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.addToCartByScanner.bind(retailerController)));
router.post('/addCartMultiScanner', (0, validation_middleware_1.validateRequest)(retailer_validation_1.addToCartMultiScannerValidation), (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.addToCartMultiScanner.bind(retailerController)));
// PDF generation
router.get('/orderPdf', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getPdfOfOrderDetails.bind(retailerController)));
// notification
router.get('/notificationList', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getNotificationList.bind(retailerController)));
router.get('/readAllNotification', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.readAllNotification.bind(retailerController)));
router.get('/readNotification/:id', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.readNotification.bind(retailerController)));
router.get('/deleteNotification/:id', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.deleteNotification.bind(retailerController)));
router.get('/deleteAllNotification', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.deleteAllNotification.bind(retailerController)));
// support ticket
router.post('/createSupportTicket', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), upload_middleware_1.multerUpload.single('attachment'), (0, validation_middleware_1.validateRequest)(retailer_validation_1.createSupportTicketValidation), (0, catchAsync_1.catchAsync)(retailerController.createSupportTicket.bind(retailerController)));
router.get('/getSupportTicket', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getSupportTicket.bind(retailerController)));
// fcm token
router.put('/fcmToken', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.putFcmToken.bind(retailerController)));
// RetailerProductCatalog CRUD routes
router.post('/product-catalogs', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), upload_middleware_1.multerUpload.single('attachment'), (0, validation_middleware_1.validateRequest)(retailer_validation_1.createRetailerProductCatalogSchema), (0, catchAsync_1.catchAsync)(retailerController.createRetailerProductCatalog.bind(retailerController)));
router.get('/product-catalogs', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getAllRetailerProductCatalogs.bind(retailerController)));
router.get('/product-catalogs/:id', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getRetailerProductCatalogById.bind(retailerController)));
router.put('/product-catalogs/:id', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), upload_middleware_1.multerUpload.single('attachment'), (0, catchAsync_1.catchAsync)(retailerController.updateRetailerProductCatalog.bind(retailerController)));
router.delete('/product-catalogs/:id', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.deleteRetailerProductCatalog.bind(retailerController)));
router.patch('/product-catalogs/:id/toggle', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.toggleRetailerProductCatalogStatus.bind(retailerController)));
// Links
router.get('/links', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getLinks.bind(retailerController)));
// story
router.get('/story', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.getAllStory.bind(retailerController)));
router.post('/story/:id', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.RETAILER), (0, catchAsync_1.catchAsync)(retailerController.viewStory.bind(retailerController)));
exports.default = router;
