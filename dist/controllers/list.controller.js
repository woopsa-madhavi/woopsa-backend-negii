"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListController = void 0;
const list_service_1 = require("../businesslogic/list.service");
const constants_1 = require("../constants");
const sendResponse_1 = require("../utils/sendResponse");
class ListController {
    constructor() {
        this.listService = new list_service_1.ListService();
    }
    async getSalesCategoryList(req, res) {
        const data = await this.listService.getSalesCategoryList();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getPriceClassList(req, res) {
        const data = await this.listService.getPriceClassList();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getCustomerList(req, res) {
        const data = await this.listService.getCustomerList();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getProductList(req, res) {
        const data = await this.listService.getProductList(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getUserList(req, res) {
        const data = await this.listService.getUserList();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getSalesRepList(req, res) {
        const data = await this.listService.getSalesRepList();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getRegisterCustomerList(req, res) {
        const data = await this.listService.getRegisterCustomerList();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getCustomerRouteList(req, res) {
        const data = await this.listService.getCustomerRouteList();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
}
exports.ListController = ListController;
