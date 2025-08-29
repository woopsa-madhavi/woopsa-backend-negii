"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManagerController = void 0;
const manager_service_1 = require("../businesslogic/manager.service");
const constants_1 = require("../constants");
const sendResponse_1 = require("../utils/sendResponse");
class ManagerController {
    constructor() {
        this.managerService = new manager_service_1.ManagerService();
    }
    async getProfile(req, res) {
        const data = await this.managerService.getProfile();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async updateRetailerLoginDevice(req, res) {
        const data = await this.managerService.updateRetailerLoginDevice(req.body, req.params.id, req.user.Id);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.UPDATE_SUCCESSFULLY_DEVICE_STATUS);
    }
    async getRetailerLoginDevice(req, res) {
        const data = await this.managerService.getRetailerLoginDevice(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.UPDATE_SUCCESSFULLY_DEVICE_STATUS);
    }
    async getCustomerList(req, res) {
        const data = await this.managerService.getCustomerList(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.UPDATE_SUCCESSFULLY_DEVICE_STATUS);
    }
    async getProductList(req, res) {
        const data = await this.managerService.getProductList(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.UPDATE_SUCCESSFULLY_DEVICE_STATUS);
    }
    async uploadProductImage(req, res) {
        const data = await this.managerService.uploadProductImage(req.body, req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.PRODUCT_IMAGE_UPLOADED);
    }
    async updateProductImage(req, res) {
        const data = await this.managerService.updateProductImage(req.body, req, Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.PRODUCT_IMAGE_UPLOADED);
    }
    async createBanner(req, res) {
        const data = await this.managerService.createBanner(req.body, req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.BANNER_CREATE_SUCCESFULLY);
    }
    async updateBanner(req, res) {
        const data = await this.managerService.updateBanner(req.body, req, Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.BANNER_UPDATE_SUCCESFULLY);
    }
    async getBannerList(req, res) {
        const data = await this.managerService.getBannerList();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.BANNER_LIST_SUCCESFULLY);
    }
    async deleteBanner(req, res) {
        const data = await this.managerService.deleteBanner(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.BANNER_DELETE_SUCCESFULLY);
    }
    //  async createBanner(req: AuthRequest, res: Response) {
    //     const data = await this.managerService.createBanner(req.body,req.user.Id);
    //     sendResponse(res, 200, true, data, Manager.BANNER_CREATE_SUCCESFULLY);
    //   }
    async getVendorList(req, res) {
        const data = await this.managerService.getVendorList(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.FETCH_VENDOR_LIST_SUCCESS);
    }
    async getAccountReceivablesList(req, res) {
        const data = await this.managerService.getAccountReceivablesList(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.FETCH_AR_LIST_SUCCESS);
    }
    async getProductById(req, res) {
        const itemNumber = Number(req.params.itemNumber);
        const data = await this.managerService.getProductById(itemNumber);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.PRODUCT_FETCHED_SUCCESSFULLY);
    }
    async getRetailerSignUp(req, res) {
        const data = await this.managerService.getRetailerSignUp(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async updateRetailerSignUp(req, res) {
        const data = await this.managerService.updateRetailerSignUp(Number(req.params.id), req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getUserList(req, res) {
        const data = await this.managerService.getUserList(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async createUser(req, res) {
        const data = await this.managerService.createUser(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async updateUser(req, res) {
        const data = await this.managerService.updateUser(Number(req.params.id), req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async createRolePermissions(req, res) {
        const data = await this.managerService.createRolePermissions(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async updateRolePermissions(req, res) {
        const data = await this.managerService.updateRolePermissions(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getUserRolePermissions(req, res) {
        const userId = Number(req.params.id); // Convert string to number
        const data = await this.managerService.getUserRolePermissions(userId);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async updateSalesRepSetting(req, res) {
        const data = await this.managerService.updateSalesRepSetting(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async updateRetailerSetting(req, res) {
        const data = await this.managerService.updateRetailerSetting(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async updateItemGlobalSetting(req, res) {
        const data = await this.managerService.updateItemGlobalSetting(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async updateWarehouseProfileSetting(req, res) {
        const data = await this.managerService.updateWarehouseProfileSetting(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async uploadWarehouseImage(req, res) {
        const data = await this.managerService.uploadWarehouseImage(req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.WAREHOUSE_IMAGE_UPLOADED);
    }
    async getAccountReceivableTotals(req, res) {
        const data = await this.managerService.getAccountReceivableTotals();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.FETCH_AR_TOTALS_SUCCESS);
    }
    async getWarehouseSetting(req, res) {
        const data = await this.managerService.getWarehouseSetting();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.WAREHOUSE_SETTING_FETCHED);
    }
    async getWarehouseContactDetails(req, res) {
        const data = await this.managerService.getWarehouseContactDetails();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.WAREHOUSE_CONTACT_DETAILS_FETCHED);
    }
    async getOrderHistory(req, res) {
        const data = await this.managerService.getOrderHistory(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getOrderHistoryByOrderNumber(req, res) {
        const data = await this.managerService.getOrderHistoryByOrderNumber(Number(req.params.id), req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getHomeSetting(req, res) {
        const data = await this.managerService.getHomeSetting();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async updateHomeSetting(req, res) {
        const data = await this.managerService.updateHomeSetting(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getProductInformation(req, res) {
        const data = await this.managerService.getProductInformation(req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    async getOrderDeliveryStatus(req, res) {
        const data = await this.managerService.getOrderDeliveryStatus(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    // ItemLimit CRUD controller methods
    async createItemLimit(req, res) {
        const data = await this.managerService.createItemLimit(req.body);
        (0, sendResponse_1.sendResponse)(res, 201, true, data, constants_1.Manager.ITEM_LIMIT_CREATED_SUCCESSFULLY);
    }
    async getItemLimitById(req, res) {
        const data = await this.managerService.getItemLimitById(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.ITEM_LIMIT_FETCHED_SUCCESSFULLY);
    }
    async getItemLimitByItemNumber(req, res) {
        const data = await this.managerService.getItemLimitByItemNumber(req.params.itemNumber);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.ITEM_LIMIT_FETCHED_SUCCESSFULLY);
    }
    async getAllItemLimits(req, res) {
        const data = await this.managerService.getAllItemLimits(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.ITEM_LIMIT_LIST_FETCHED_SUCCESSFULLY);
    }
    async updateItemLimit(req, res) {
        const data = await this.managerService.updateItemLimit(Number(req.params.id), req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.ITEM_LIMIT_UPDATED_SUCCESSFULLY);
    }
    async deleteItemLimit(req, res) {
        const data = await this.managerService.deleteItemLimit(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.General.SUCCESS);
    }
    // NotificationScheduler controller methods
    async createNotificationScheduler(req, res) {
        const data = await this.managerService.createNotificationScheduler(req.body);
        (0, sendResponse_1.sendResponse)(res, 201, true, data, 'Notification scheduler created successfully');
    }
    async getAllNotificationSchedulers(req, res) {
        const data = await this.managerService.getAllNotificationSchedulers(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, 'Notification schedulers retrieved successfully');
    }
    async getNotificationSchedulerById(req, res) {
        const data = await this.managerService.getNotificationSchedulerById(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, 'Notification scheduler retrieved successfully');
    }
    async updateNotificationScheduler(req, res) {
        const data = await this.managerService.updateNotificationScheduler(Number(req.params.id), req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, 'Notification scheduler updated successfully');
    }
    async deleteNotificationScheduler(req, res) {
        const data = await this.managerService.deleteNotificationScheduler(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, 'Notification scheduler deleted successfully');
    }
    async getNotificationSchedulersByUser(req, res) {
        const data = await this.managerService.getNotificationSchedulersByUser(Number(req.params.userId), req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, 'User notification schedulers retrieved successfully');
    }
    async toggleNotificationSchedulerStatus(req, res) {
        const data = await this.managerService.toggleNotificationSchedulerStatus(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, 'Notification scheduler status toggled successfully');
    }
    async getSupportTicket(req, res) {
        const data = await this.managerService.getSupportTicket(req.query, req.params.status);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, 'Support ticket retrieved successfully');
    }
    async updateSupportTicket(req, res) {
        const data = await this.managerService.updateSupportTicket(Number(req.params.id), req.body);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, 'Support ticket updated successfully');
    }
    async setCustomerLimit(req, res) {
        const data = await this.managerService.setCustomerLimit(req.body, Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, 'Customer limit set successfully');
    }
    // Link CRUD controller methods
    async createLink(req, res) {
        const data = await this.managerService.createLink(req.body, req);
        (0, sendResponse_1.sendResponse)(res, 201, true, data, constants_1.Manager.LINK_CREATED_SUCCESSFULLY);
    }
    async getLinkById(req, res) {
        const data = await this.managerService.getLinkById(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.LINK_FETCHED_SUCCESSFULLY);
    }
    async getAllLinks(req, res) {
        const data = await this.managerService.getAllLinks(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.LINK_LIST_FETCHED_SUCCESSFULLY);
    }
    async updateLink(req, res) {
        const data = await this.managerService.updateLink(Number(req.params.id), req.body, req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.LINK_UPDATED_SUCCESSFULLY);
    }
    async deleteLink(req, res) {
        const data = await this.managerService.deleteLink(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.LINK_DELETED_SUCCESSFULLY);
    }
    async toggleLinkStatus(req, res) {
        const data = await this.managerService.toggleLinkStatus(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.LINK_STATUS_TOGGLED_SUCCESSFULLY);
    }
    // Story CRUD controller methods
    async createStory(req, res) {
        const data = await this.managerService.createStory(req.body, req);
        (0, sendResponse_1.sendResponse)(res, 201, true, data, constants_1.Manager.STORY_CREATED_SUCCESSFULLY);
    }
    async getStoryById(req, res) {
        const data = await this.managerService.getStoryById(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.STORY_FETCHED_SUCCESSFULLY);
    }
    async getAllStories(req, res) {
        const data = await this.managerService.getAllStories(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.STORY_LIST_FETCHED_SUCCESSFULLY);
    }
    async updateStory(req, res) {
        const data = await this.managerService.updateStory(Number(req.params.id), req.body, req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.STORY_UPDATED_SUCCESSFULLY);
    }
    async deleteStory(req, res) {
        const data = await this.managerService.deleteStory(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.STORY_DELETED_SUCCESSFULLY);
    }
    async toggleStoryStatus(req, res) {
        const data = await this.managerService.toggleStoryStatus(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.STORY_STATUS_TOGGLED_SUCCESSFULLY);
    }
    // RetailerProductCatalog CRUD controller methods
    async createRetailerProductCatalog(req, res) {
        const data = await this.managerService.createRetailerProductCatalog(req.body, req);
        (0, sendResponse_1.sendResponse)(res, 201, true, data, constants_1.Manager.RETAILER_PRODUCT_CATALOG_CREATED_SUCCESSFULLY);
    }
    async getAllRetailerProductCatalogs(req, res) {
        const data = await this.managerService.getAllRetailerProductCatalogs(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.RETAILER_PRODUCT_CATALOG_LIST_FETCHED_SUCCESSFULLY);
    }
    async updateRetailerProductCatalog(req, res) {
        const data = await this.managerService.updateRetailerProductCatalog(Number(req.params.id), req.body, req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.RETAILER_PRODUCT_CATALOG_UPDATED_SUCCESSFULLY);
    }
    async deleteRetailerProductCatalog(req, res) {
        const data = await this.managerService.deleteRetailerProductCatalog(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.RETAILER_PRODUCT_CATALOG_DELETED_SUCCESSFULLY);
    }
    // WebView CRUD controller methods
    async createWebView(req, res) {
        const data = await this.managerService.createWebView(req.body, req);
        (0, sendResponse_1.sendResponse)(res, 201, true, data, constants_1.Manager.WEBVIEW_CREATED_SUCCESSFULLY);
    }
    async getWebViewById(req, res) {
        const data = await this.managerService.getWebViewById(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.WEBVIEW_FETCHED_SUCCESSFULLY);
    }
    async getAllWebViews(req, res) {
        const data = await this.managerService.getAllWebViews(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.WEBVIEW_LIST_FETCHED_SUCCESSFULLY);
    }
    async updateWebView(req, res) {
        const data = await this.managerService.updateWebView(Number(req.params.id), req.body, req);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.WEBVIEW_UPDATED_SUCCESSFULLY);
    }
    async deleteWebView(req, res) {
        const data = await this.managerService.deleteWebView(Number(req.params.id));
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.WEBVIEW_DELETED_SUCCESSFULLY);
    }
    async getWebViewsBySection(req, res) {
        const section = req.params.section;
        const data = await this.managerService.getWebViewsBySection(section);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.WEBVIEW_LIST_FETCHED_SUCCESSFULLY);
    }
    async getWebViewsGroupedBySection(req, res) {
        const data = await this.managerService.getWebViewsGroupedBySection(req.query);
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.WEBVIEW_GROUPED_FETCHED_SUCCESSFULLY);
    }
    async getAllWebViewsGrouped(req, res) {
        const data = await this.managerService.getAllWebViewsGrouped();
        (0, sendResponse_1.sendResponse)(res, 200, true, data, constants_1.Manager.WEBVIEW_GROUPED_FETCHED_SUCCESSFULLY);
    }
}
exports.ManagerController = ManagerController;
