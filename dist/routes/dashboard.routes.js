"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const verifyUser_middleware_1 = __importDefault(require("../middlewares/verifyUser.middleware"));
const request_body_interface_1 = require("../interfaces/request.body.interface");
const catchAsync_1 = require("../utils/catchAsync");
const dashboard_controller_1 = require("../controllers/dashboard.controller");
const verifyToken_middleware_1 = __importDefault(require("../middlewares/verifyToken.middleware"));
const router = (0, express_1.Router)();
const dashboardController = new dashboard_controller_1.DashboardController();
router.post('/distributorDashboard', (0, verifyUser_middleware_1.default)(request_body_interface_1.ROLES.MANAGER), (0, catchAsync_1.catchAsync)(dashboardController.getDistributorDashboard.bind(dashboardController)));
router.get('/discountedItems', verifyToken_middleware_1.default, (0, catchAsync_1.catchAsync)(dashboardController.getDiscountedItems.bind(dashboardController)));
router.get('/newItem', verifyToken_middleware_1.default, (0, catchAsync_1.catchAsync)(dashboardController.getNewItem.bind(dashboardController)));
router.get('/popularItems', verifyToken_middleware_1.default, (0, catchAsync_1.catchAsync)(dashboardController.getPopularItems.bind(dashboardController)));
router.get('/promotedItems', verifyToken_middleware_1.default, (0, catchAsync_1.catchAsync)(dashboardController.getPromotedItems.bind(dashboardController)));
exports.default = router;
