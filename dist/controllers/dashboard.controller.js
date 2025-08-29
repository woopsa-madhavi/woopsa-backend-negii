"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardController = void 0;
const dashboard_service_1 = require("../businesslogic/dashboard.service");
const sendResponse_1 = require("../utils/sendResponse");
const constants_1 = require("../constants");
class DashboardController {
    constructor() {
        this.dashboardService = new dashboard_service_1.DashboardService();
    }
    async getDistributorDashboard(req, res) {
        const data = await this.dashboardService.getDistributorDashboard(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getDiscountedItems(req, res) {
        const data = await this.dashboardService.getDiscountedItems(req.query, Number(req.user.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getNewItem(req, res) {
        const data = await this.dashboardService.getNewItem(req.query, Number(req.user.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getPopularItems(req, res) {
        const data = await this.dashboardService.getPopularItems(req.user.id);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getPromotedItems(req, res) {
        const data = await this.dashboardService.getPromotedItems(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
}
exports.DashboardController = DashboardController;
