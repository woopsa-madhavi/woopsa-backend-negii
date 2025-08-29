"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListService = void 0;
const sequelize_1 = require("sequelize");
const inventory_model_1 = require("../models/mmsql/inventory.model");
const priceClass_mode_1 = __importDefault(require("../models/mmsql/priceClass.mode"));
const salesCategory_model_1 = __importDefault(require("../models/mmsql/salesCategory.model"));
const user_model_1 = require("../models/mmsql/user.model");
const salesrep_model_1 = require("../models/mmsql/salesrep.model");
const customer_model_1 = require("../models/mmsql/customer.model");
const retailer_model_1 = require("../models/postgres/retailer.model");
const helper_1 = require("../utils/helper");
const customerRoutes_model_1 = require("../models/mmsql/customerRoutes.model");
class ListService {
    async getSalesCategoryList() {
        const salesCategory = await salesCategory_model_1.default.findAll({
            attributes: ['Sales_Category', 'Category_Desc']
        });
        return salesCategory;
    }
    async getPriceClassList() {
        const priceClass = await priceClass_mode_1.default.findAll({
            attributes: ['Price_Class', 'Class_Desc']
        });
        return priceClass;
    }
    async getProductList(query) {
        const { search, page = 1, limit = 50 } = query;
        const whereClause = search
            ? {
                [sequelize_1.Op.or]: [
                    { Item_Number: { [sequelize_1.Op.like]: `%${search}%` } },
                    { Description: { [sequelize_1.Op.like]: `%${search}%` } },
                    { ALT_Description2: { [sequelize_1.Op.like]: `%${search}%` } },
                ],
            }
            : {};
        const result = await inventory_model_1.Inventory.findAll({
            where: whereClause,
            order: [['Date_Created', 'DESC']],
            limit: search ? undefined : limit,
            offset: search ? undefined : (page - 1) * limit,
        });
        return result;
    }
    async getCustomerList() {
        const findCustomer = await customer_model_1.Customer.findAll({
            where: {
                C_Inactive: false
            },
            attributes: ['C_Number', 'C_Name', 'C_CoName']
        });
        return findCustomer;
    }
    async getUserList() {
        return await user_model_1.Users.findAll({
            attributes: ['UserNumber', 'UserID', 'UserName'],
        });
    }
    async getSalesRepList() {
        return await salesrep_model_1.SalesRep.findAll({
            attributes: ['S_Number', 'S_Desc'],
            where: {
                S_Desc: {
                    [sequelize_1.Op.and]: [
                        { [sequelize_1.Op.not]: null },
                        { [sequelize_1.Op.ne]: '' },
                    ],
                },
            },
        });
    }
    async getRegisterCustomerList() {
        const registerCustomer = await retailer_model_1.Retailer.findAll({
            where: {
                isActive: true
            },
            attributes: ['Customer_Number']
        });
        const finalList = await Promise.all(registerCustomer.map(async (customer) => {
            const customerName = await (0, helper_1.getRegisterCustomerName)(customer.Customer_Number);
            return {
                ...customer.dataValues,
                customerName
            };
        }));
        return finalList;
    }
    async getCustomerRouteList() {
        const route = await customerRoutes_model_1.CustomerRoute.findAll({
            attributes: [
                'Route_Number',
            ],
            group: ['Route_Number'],
            raw: true
        });
        const stop = await customerRoutes_model_1.CustomerRoute.findAll({
            attributes: [
                'Stop_Number',
            ],
            group: ['Stop_Number'],
            raw: true
        });
        return { route, stop };
    }
}
exports.ListService = ListService;
