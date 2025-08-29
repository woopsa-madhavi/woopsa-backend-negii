"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManagerService = void 0;
const moment_1 = __importDefault(require("moment"));
const constants_1 = require("../constants");
const customer_model_1 = require("../models/mmsql/customer.model");
const inventory_model_1 = require("../models/mmsql/inventory.model");
const inventoryUpc_model_1 = require("../models/mmsql/inventoryUpc.model");
const device_model_1 = require("../models/postgres/device.model");
const product_model_1 = require("../models/postgres/product.model");
const AppError_1 = require("../utils/AppError");
const azureUploader_1 = require("../utils/azureUploader");
const sequelize_1 = require("sequelize");
const priceClass_model_1 = require("../models/mmsql/priceClass.model");
const banner_model_1 = __importDefault(require("../models/postgres/banner.model"));
const salesCategory_model_1 = require("../models/mmsql/salesCategory.model");
const vendor_model_1 = require("../models/mmsql/vendor.model");
const custReceivables_model_1 = require("../models/mmsql/custReceivables.model");
const token_model_1 = require("../models/postgres/token.model");
const retailer_model_1 = require("../models/postgres/retailer.model");
const helper_1 = require("../utils/helper");
const emails_1 = require("../view/emails");
const sendMail_1 = require("../utils/sendMail");
const users_model_1 = require("../models/postgres/users.model");
const salesrep_model_1 = require("../models/mmsql/salesrep.model");
const rolesPermission_model_1 = require("../models/postgres/rolesPermission.model");
const wareHouseSetting_model_1 = require("../models/postgres/wareHouseSetting.model");
const arDefinitions_model_1 = require("../models/mmsql/arDefinitions.model");
const arDetails_model_1 = require("../models/mmsql/arDetails.model");
const orderHeader_model_1 = require("../models/mmsql/orderHeader.model");
const distributor_model_1 = require("../models/mmsql/distributor.model");
const orderDetail_model_1 = require("../models/mmsql/orderDetail.model");
const homeSetting_model_1 = __importDefault(require("../models/postgres/homeSetting.model"));
const setting_model_1 = __importDefault(require("../models/postgres/setting.model"));
const itemLimit_model_1 = require("../models/postgres/itemLimit.model");
const customerRoutes_model_1 = require("../models/mmsql/customerRoutes.model");
const notificationSchedular_model_1 = require("../models/postgres/notificationSchedular.model");
const inventoryStatus_model_1 = __importDefault(require("../models/mmsql/inventoryStatus.model"));
const supportTicket_model_1 = require("../models/postgres/supportTicket.model");
const links_model_1 = require("../models/postgres/links.model");
const Story_model_1 = require("../models/postgres/Story.model");
const retailerProductCatalog_model_1 = require("../models/postgres/retailerProductCatalog.model");
const WebView_model_1 = __importDefault(require("../models/postgres/WebView.model"));
class ManagerService {
    async getProfile() {
        const getProfile = await distributor_model_1.Distributor.findOne({});
        const getProfileImage = await setting_model_1.default.findOne({});
        return {
            ...getProfile?.dataValues,
            image: getProfileImage?.dataValues.warehouseImage
        };
    }
    async updateRetailerLoginDevice(body, id, userId) {
        // Find the device first
        let Id = parseInt(id);
        const device = await device_model_1.RetailerDevice.findByPk(Id);
        if (!device) {
            throw new AppError_1.AppError('Device not found', 404);
        }
        const { customerNumber } = device;
        // Use transaction for data consistency
        const transaction = await device_model_1.RetailerDevice.sequelize.transaction();
        try {
            const updateOperations = [];
            // Handle session deactivation
            if (body.sessionActive === false) {
                // Delete all tokens for this retailer
                updateOperations.push(token_model_1.Token.destroy({
                    where: { retailerId: customerNumber },
                    transaction
                }));
                // Update all devices for this customer to inactive session
                updateOperations.push(device_model_1.RetailerDevice.update({ sessionActive: false, isAllow: false }, {
                    where: { customerNumber },
                    transaction
                }));
            }
            // Handle device access revocation
            if (body.isAllow === false) {
                // Delete tokens for this specific device
                updateOperations.push(token_model_1.Token.destroy({
                    where: { deviceId: customerNumber },
                    transaction
                }));
                // Update this specific device to not allowed
                updateOperations.push(device_model_1.RetailerDevice.update({ isAllow: false }, {
                    where: { id },
                    transaction
                }));
            }
            // Execute all operations in parallel
            await Promise.all(updateOperations);
            // Update the main device record
            const [updatedRows] = await device_model_1.RetailerDevice.update(body, {
                where: { id },
                transaction
            });
            // Commit transaction
            await transaction.commit();
            if (updatedRows === 0) {
                throw new AppError_1.AppError('Failed to update device', 400);
            }
            return { success: true, message: 'Device updated successfully' };
        }
        catch (error) {
            // Rollback transaction on error
            await transaction.rollback();
            throw error;
        }
    }
    async getRetailerSignUp(query) {
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        let isAllow = query.isAllow === "true" ? true : false;
        const { count: totalCount, rows: retailerList } = await retailer_model_1.Retailer.findAndCountAll({
            where: { isAllow: isAllow },
        });
        const retailerListWithCustomer = await Promise.all(retailerList.map(async (e) => {
            const customer = await this.getRetailerList(e.Customer_Number);
            return {
                ...e.dataValues,
                customer,
            };
        }));
        return {
            totalCount,
            page,
            limit,
            retailerListWithCustomer,
        };
    }
    async updateRetailerSignUp(id, body) {
        const retailer = await retailer_model_1.Retailer.findOne({
            where: {
                id: id
            }
        });
        const companyName = await distributor_model_1.Distributor.findOne({ attributes: ["D_Name"] });
        if (body.isAllow) {
            {
                const customerEmail = await customer_model_1.Customer.findOne({
                    where: {
                        C_Number: retailer?.Customer_Number
                    },
                    attributes: ['C_Email']
                });
                const password = (0, helper_1.generateRandomString)();
                const newPassword = await (0, helper_1.hashPassword)(password);
                await retailer_model_1.Retailer.update({ password: newPassword }, {
                    where: {
                        Customer_Number: id
                    }
                });
                body.password = newPassword;
                const htmlContent = (0, emails_1.generateNewCredentialsEmail)(customerEmail?.C_Name || customerEmail?.C_CoName || "", customerEmail?.C_Email, password);
                await (0, sendMail_1.sendEmail)({
                    to: customerEmail?.C_Email,
                    subject: `Welcome to ${companyName?.D_Name} – Your Account is Ready!`,
                    html: htmlContent,
                });
            }
        }
        await retailer_model_1.Retailer.update(body, {
            where: {
                id: id
            }
        });
        return retailer;
    }
    async getRetailerLoginDevice(query) {
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        const isAllow = query.pending === "true" ? false : true;
        console.log(isAllow, 'isAllow');
        const { count: totalCount, rows: deviceList } = await device_model_1.RetailerDevice.findAndCountAll({
            where: { isAllow },
            limit,
            offset: (page - 1) * limit,
            order: [['createdAt', 'DESC']],
        });
        const deviceListWithCustomer = await Promise.all(deviceList.map(async (e) => {
            const customer = await this.getRetailerList(e.customerNumber);
            return {
                ...e.dataValues,
                customer,
            };
        }));
        return {
            totalCount,
            page,
            limit,
            deviceList: deviceListWithCustomer,
        };
    }
    async getCustomerList(query) {
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        const search = query.search || '';
        const whereCondition = search
            ? {
                [sequelize_1.Op.or]: [
                    { C_Number: { [sequelize_1.Op.like]: `%${search}%` } },
                    { C_Name: { [sequelize_1.Op.like]: `%${search}%` } },
                    { C_PhoneMobile: { [sequelize_1.Op.like]: `%${search}%` } },
                    { C_Address: { [sequelize_1.Op.like]: `%${search}%` } },
                    { C_Email: { [sequelize_1.Op.like]: `%${search}%` } },
                ],
            }
            : {};
        const { count: totalCount, rows: customerList } = await customer_model_1.Customer.findAndCountAll({
            attributes: [
                'C_Number',
                'C_Name',
                'C_Email',
                'C_Inactive',
                'C_CoName',
                'C_PhoneMobile',
                'C_Address',
                'C_City',
                'C_State',
                'C_Zip',
                'C_DateCreated',
                'C_Inactive'
            ],
            where: whereCondition,
            include: [
                {
                    model: customerRoutes_model_1.CustomerRoute,
                    as: 'Routes',
                    attributes: ['Route_Number', 'Stop_Number'],
                },
            ],
            limit,
            offset: (page - 1) * limit,
            order: [['C_DateCreated', 'DESC']],
        });
        const customerNumbers = customerList.map((customer) => customer.C_Number);
        // 📦 Get order statistics
        const orderStats = await orderHeader_model_1.OrderHeader.findAll({
            where: {
                C_Number: { [sequelize_1.Op.in]: customerNumbers }
            },
            attributes: [
                'C_Number',
                'Order_Source',
                [sequelize_1.Sequelize.fn('COUNT', sequelize_1.Sequelize.col('Order_Number')), 'orderCount']
            ],
            group: ['C_Number', 'Order_Source'],
            raw: true
        });
        const statsMap = new Map();
        orderStats.forEach((stat) => {
            const customerNumber = stat.C_Number;
            if (!statsMap.has(customerNumber)) {
                statsMap.set(customerNumber, { ERP: 0, Mobile: 0, Web: 0 });
            }
            const customerStats = statsMap.get(customerNumber);
            if (stat.Order_Source === 12)
                customerStats.Mobile = parseInt(stat.orderCount);
            else if (stat.Order_Source === 13)
                customerStats.Web = parseInt(stat.orderCount);
            else
                customerStats.ERP = parseInt(stat.orderCount);
        });
        const customerLimits = await retailer_model_1.Retailer.findAll({
            where: {
                Customer_Number: { [sequelize_1.Op.in]: customerNumbers }
            },
            attributes: ['Customer_Number', 'maxOrderLimit', 'minOrderAmount'],
            raw: true
        });
        const limitMap = new Map();
        customerLimits.forEach(limit => {
            limitMap.set(limit.Customer_Number, {
                maxOrderLimit: limit.maxOrderLimit,
                minOrderAmount: limit.minOrderAmount
            });
        });
        const customerListWithStats = await Promise.all(customerList.map(async (customer) => {
            const customerStats = statsMap.get(customer.C_Number) || {
                ERP: 0,
                Mobile: 0,
                Web: 0
            };
            const customerLimit = limitMap.get(customer.C_Number) || {
                maxOrderLimit: null,
                minOrderAmount: null
            };
            const isRegisterCustomer = await (0, helper_1.checkRegisterCustomer)(customer.C_Number);
            return {
                ...customer.toJSON(),
                isRegisterCustomer,
                orderStats: customerStats,
                customerLimit
            };
        }));
        return {
            totalCount,
            page,
            limit,
            totalPages: Math.ceil(totalCount / limit),
            customerList: customerListWithStats,
        };
    }
    async getCustomerListWithOrderStats(query) {
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        const search = query.search || '';
        const whereCondition = search
            ? {
                [sequelize_1.Op.or]: [
                    { C_Number: { [sequelize_1.Op.like]: `%${search}%` } },
                    { C_Name: { [sequelize_1.Op.like]: `%${search}%` } },
                    { C_PhoneMobile: { [sequelize_1.Op.like]: `%${search}%` } },
                    { C_Address: { [sequelize_1.Op.like]: `%${search}%` } },
                ],
            }
            : {};
        // Get customers with pagination
        const { count: totalCount, rows: customerList } = await customer_model_1.Customer.findAndCountAll({
            attributes: [
                'C_Number',
                'C_Name',
                'C_Email',
                'C_Inactive',
                'C_CoName',
                'C_PhoneMobile',
                'C_Address',
                'C_City',
                'C_State',
                'C_Zip',
                'C_DateCreated',
            ],
            where: whereCondition,
            limit,
            offset: (page - 1) * limit,
            order: [['C_DateCreated', 'DESC']],
        });
        // Get order statistics for each customer
        const customerNumbers = customerList.map((customer) => customer.C_Number);
        const orderStats = await orderHeader_model_1.OrderHeader.findAll({
            where: {
                C_Number: { [sequelize_1.Op.in]: customerNumbers }
            },
            attributes: [
                'C_Number',
                'Order_Source',
                [sequelize_1.Sequelize.fn('COUNT', sequelize_1.Sequelize.col('Order_Number')), 'orderCount']
            ],
            group: ['C_Number', 'Order_Source'],
            raw: true
        });
        // Create a map for quick lookup of order stats by customer
        const statsMap = new Map();
        orderStats.forEach((stat) => {
            const customerNumber = stat.C_Number;
            if (!statsMap.has(customerNumber)) {
                statsMap.set(customerNumber, {
                    ERP: 0,
                    Mobile: 0,
                    Web: 0
                });
            }
            const customerStats = statsMap.get(customerNumber);
            if (stat.Order_Source === 1) {
                customerStats.ERP = parseInt(stat.orderCount);
            }
            else if (stat.Order_Source === 12) {
                customerStats.Mobile = parseInt(stat.orderCount);
            }
            else if (stat.Order_Source === 13) {
                customerStats.Web = parseInt(stat.orderCount);
            }
        });
        // Combine customer data with order statistics
        const customerListWithStats = customerList.map((customer) => {
            const customerStats = statsMap.get(customer.C_Number) || {
                ERP: 0,
                Mobile: 0,
                Web: 0
            };
            return {
                ...customer.toJSON(),
                orderStats: customerStats
            };
        });
        return {
            totalCount,
            page,
            limit,
            totalPages: Math.ceil(totalCount / limit),
            customerList: customerListWithStats,
        };
    }
    async getProductList(query) {
        let { page = 1, limit = 10, salesCategoryId, search, priceClassId } = query;
        page = Number(page);
        limit = Number(limit);
        let whereClause = {
            I_Inactive: false,
        };
        let searchInUPC = false;
        // Detect if this is a UPC search
        if (Array.isArray(salesCategoryId) && salesCategoryId.length > 0) {
            whereClause.Sales_Category = { [sequelize_1.Op.in]: salesCategoryId };
        }
        if (Array.isArray(priceClassId) && priceClassId.length > 0) {
            whereClause.Price_Class = { [sequelize_1.Op.in]: priceClassId };
        }
        if (search) {
            const searchValue = `%${search}%`;
            if (/^\d{8,}$/.test(search)) {
                searchInUPC = true;
            }
            else {
                whereClause[sequelize_1.Op.or] = [
                    { Item_Number: { [sequelize_1.Op.like]: searchValue } },
                    { Description: { [sequelize_1.Op.like]: searchValue } },
                    { ALT_Description2: { [sequelize_1.Op.like]: searchValue } },
                ];
            }
        }
        const includeUPC = {
            model: inventoryUpc_model_1.InventoryUPC,
            as: 'UPCList',
            attributes: ['UPC_Number'],
            where: {
                Status: 0,
                ...(searchInUPC ? { UPC_Number: { [sequelize_1.Op.like]: `%${search}%` } } : {})
            },
            required: searchInUPC
        };
        let totalCount = 0;
        if (searchInUPC) {
            const counted = await inventory_model_1.Inventory.findAll({
                attributes: ['Item_Number'],
                where: whereClause,
                include: [
                    {
                        ...includeUPC,
                        attributes: []
                    }
                ],
                group: ['Inventory.Item_Number'],
                raw: true,
                logging: false
            });
            totalCount = counted.length;
        }
        else {
            totalCount = await inventory_model_1.Inventory.count({
                where: whereClause,
                logging: false
            });
        }
        const productList = await inventory_model_1.Inventory.findAll({
            attributes: [
                'Pack', 'Description', 'Item_Number', 'CaseCount', 'UOM',
                'Price1', 'Price2', 'BaseCost', 'Invoice_Cost', 'AvgCost',
                'NetCost', 'eCommerce', 'I_Inactive', 'Date_Created',
                'OTP_Number', 'Price_Subclass', 'UnitOunces'
            ],
            where: whereClause,
            include: [
                {
                    model: salesCategory_model_1.SalesCategory,
                    as: 'SalesCategory',
                    attributes: ['Category_Desc'],
                    required: false
                },
                {
                    model: priceClass_model_1.PriceClass,
                    as: 'PriceClass',
                    attributes: ['Class_Desc'],
                    required: false
                },
                {
                    model: inventoryStatus_model_1.default,
                    as: 'inventoryStatus',
                    attributes: ['Inventory_OnHand'],
                    required: false
                },
                includeUPC
            ],
            order: [['Date_Created', 'DESC']],
            limit,
            offset: (page - 1) * limit,
            logging: false
        });
        const itemNumbers = productList.map(e => e.Item_Number);
        const otpNumbers = productList.map(e => e.OTP_Number);
        const productImages = await product_model_1.ProductImage.findAll({
            where: {
                product_number: { [sequelize_1.Op.in]: itemNumbers.map(String) },
                isAllow: true
            }
        });
        const imageMap = new Map(productImages.map(img => [img.product_number, img]));
        const inventoryMap = await (0, helper_1.getInventoryMap)(itemNumbers);
        const taxMap = await (0, helper_1.getTaxRateMap)(otpNumbers);
        const finalProductList = await Promise.all(productList.map(async (e) => {
            const itemStr = e.Item_Number.toString();
            const productImage = imageMap.get(itemStr) || null;
            const inventoryOnHand = inventoryMap[e.Item_Number] ?? 0;
            const taxRate = taxMap[e.OTP_Number] ?? 0;
            let getProductList = await itemLimit_model_1.ItemLimit.findOne({
                where: {
                    Item_Number: e.Item_Number
                }
            });
            return {
                Pack: e.Pack,
                Description: e.Description,
                Item_Number: e.Item_Number,
                CaseCount: e.CaseCount,
                UOM: e.UOM,
                QtyLimit: getProductList || null,
                Price1: e.Price1,
                Price2: e.Price2,
                Tax_Rate: taxRate,
                UnitOunces: e.UnitOunces,
                OTP_Number: e.OTP_Number,
                BaseCost: e.BaseCost,
                Invoice_Cost: e.Invoice_Cost,
                AvgCost: e.AvgCost,
                NetCost: e.NetCost,
                UPCList: e.UPCList,
                imageId: productImage?.id || null,
                Inventory_OnHand: inventoryOnHand,
                SalesCategory: e.SalesCategory?.Category_Desc || null,
                PriceClass: e.PriceClass?.Class_Desc || null,
                showDistributorImage: productImage?.isAllow ?? false,
                distributorImage: productImage?.img_url || null,
                masterImage: `${process.env.AZUREIMAGESERVER}${e.UPCList?.[0]?.UPC_Number}.jpg`,
            };
        }));
        return {
            totalCount,
            page,
            limit,
            totalPages: Math.ceil(totalCount / limit),
            finalProductList
        };
    }
    async getProductById(itemNumber) {
        let product = await inventory_model_1.Inventory.findOne({
            where: { Item_Number: itemNumber },
            include: [
                {
                    model: inventoryUpc_model_1.InventoryUPC,
                    as: 'UPCList',
                    attributes: ['UPC_Number'],
                    where: { Status: 0 },
                    required: false,
                },
            ],
        });
        if (!product) {
            throw new Error(constants_1.Manager.PRODUCT_NOT_FOUND);
        }
        product = product?.dataValues;
        let inventoryOnHand = await (0, helper_1.getInventoryOnHand)(product?.Item_Number || 0);
        let object = {
            ...product,
            inventoryOnHand
        };
        return object;
    }
    async uploadProductImage(body, req) {
        const file = req.file;
        const { wareHouseName } = req.user;
        if (!file) {
            throw new AppError_1.AppError(constants_1.AuthMessage.FILE_NOT_FOUND, 400);
        }
        const result = await (0, azureUploader_1.uploadFileToAzure)(file.buffer, file.originalname, file.mimetype, wareHouseName);
        if (!result.success) {
            throw new AppError_1.AppError(result.error || constants_1.AuthMessage.FILE_NOT_FOUND, 500);
        }
        const productImage = await product_model_1.ProductImage.create({
            product_number: body.product_number.toString(),
            img_url: result.url || '',
            isAllow: body.isAllow,
        });
        return productImage;
    }
    async updateProductImage(body, req, id) {
        const file = req.file;
        const { wareHouseName } = req.user;
        if (file) {
            const result = await (0, azureUploader_1.uploadFileToAzure)(file.buffer, file.originalname, file.mimetype, wareHouseName);
            if (!result.success) {
                throw new AppError_1.AppError(result.error || constants_1.AuthMessage.FILE_NOT_FOUND, 500);
            }
            const productImage = await product_model_1.ProductImage.update({ img_url: result.url || '' }, {
                where: { id: id }
            });
            return productImage;
        }
        else {
            const result = await product_model_1.ProductImage.update({ isAllow: body.isAllow }, {
                where: { id: id }
            });
            return result;
        }
    }
    async createBanner(body, req) {
        const file = req.file;
        const { wareHouseName } = req.user;
        if (!file) {
            throw new AppError_1.AppError(constants_1.AuthMessage.FILE_NOT_FOUND, 400);
        }
        const result = await (0, azureUploader_1.uploadFileToAzure)(file.buffer, file.originalname, file.mimetype, wareHouseName);
        body.image_url = result.url || '';
        const banner = await banner_model_1.default.create(body);
        return banner;
    }
    async updateBanner(body, req, id) {
        const { wareHouseName } = req.user;
        if (req.file) {
            const result = await (0, azureUploader_1.uploadFileToAzure)(req.file.buffer, req.file.originalname, req.file.mimetype, wareHouseName);
            body.image_url = result.url || '';
        }
        const banner = await banner_model_1.default.update(body, {
            where: { id: id }
        });
        return banner;
    }
    async getBannerList() {
        const { count: totalCount, rows: bannerList } = await banner_model_1.default.findAndCountAll({
            where: {
                isActive: true,
                status: true,
                endDate: {
                    [sequelize_1.Op.gt]: new Date()
                }
            },
            order: [['createdAt', 'DESC']],
        });
        // Process each banner to include inventory data
        const bannerListWithInventory = await Promise.all(bannerList.map(async (banner) => {
            console.log(banner, 'banner');
            const bannerData = banner.toJSON();
            // Parse inventors field if it exists
            if (bannerData.inventors) {
                try {
                    // Handle both array and string formats
                    let itemNumbers;
                    if (Array.isArray(bannerData.inventors)) {
                        // If inventors is already an array, convert strings to numbers
                        itemNumbers = bannerData.inventors.map((item) => parseInt(item));
                    }
                    else if (typeof bannerData.inventors === 'string') {
                        // If inventors is a string, split by comma and convert to numbers
                        itemNumbers = bannerData.inventors.split(',').map((item) => parseInt(item.trim()));
                    }
                    else {
                        itemNumbers = [];
                    }
                    // Filter out any invalid numbers
                    const validItemNumbers = itemNumbers.filter((num) => !isNaN(num));
                    if (validItemNumbers.length > 0) {
                        console.log(validItemNumbers, 'validItemNumbers');
                        // Fetch inventory data for these item numbers
                        const inventoryData = await inventory_model_1.Inventory.findAll({
                            where: {
                                Item_Number: { [sequelize_1.Op.in]: validItemNumbers }
                            },
                            attributes: ['Item_Number', 'Description'],
                            raw: true
                        });
                        bannerData.inventoryItems = inventoryData.map((item) => item.Item_Number + ' - ' + item.Description);
                    }
                    else {
                        bannerData.inventoryItems = [];
                    }
                }
                catch (error) {
                    console.error('Error parsing inventors field:', error);
                    bannerData.inventoryItems = [];
                }
            }
            else {
                bannerData.inventoryItems = [];
            }
            return bannerData;
        }));
        return {
            bannerList: bannerListWithInventory,
        };
    }
    async deleteBanner(id) {
        const banner = await banner_model_1.default.update({ isActive: false }, {
            where: { id: id }
        });
        return banner;
    }
    async getVendorList(query) {
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        const search = query.search?.trim() || '';
        let whereCondition = {};
        if (search) {
            const orConditions = [];
            // If numeric, search by Primary_Vendor
            if (!isNaN(Number(search))) {
                orConditions.push({ Primary_Vendor: Number(search) });
            }
            // Always allow name and other text field matches
            orConditions.push({ V_Description: { [sequelize_1.Op.like]: `%${search}%` } }, { V_FEIN: { [sequelize_1.Op.like]: `%${search}%` } }, { V_Addr1: { [sequelize_1.Op.like]: `%${search}%` } }, { V_Addr2: { [sequelize_1.Op.like]: `%${search}%` } }, { V_City: { [sequelize_1.Op.like]: `%${search}%` } }, { V_State: { [sequelize_1.Op.like]: `%${search}%` } }, { V_Zip: { [sequelize_1.Op.like]: `%${search}%` } }, { V_Phone: { [sequelize_1.Op.like]: `%${search}%` } }, { V_Email: { [sequelize_1.Op.like]: `%${search}%` } });
            whereCondition = { [sequelize_1.Op.or]: orConditions };
        }
        const { count: totalCount, rows: vendorList } = await vendor_model_1.Vendor.findAndCountAll({
            attributes: [
                'Primary_Vendor',
                'V_Description',
                'V_Addr1',
                'V_Addr2',
                'V_City',
                'V_State',
                'V_Zip',
                'V_Phone',
                'V_Terms',
                'V_Email',
                'V_FEIN',
                'Date_Created',
            ],
            where: whereCondition,
            limit,
            offset: (page - 1) * limit,
            order: [['Date_Created', 'DESC']],
        });
        return {
            totalCount,
            page,
            limit,
            vendorList,
        };
    }
    async getAccountReceivablesList(query) {
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        const search = query.search?.trim() || '';
        const tab = (query.tab || 'charges').trim().toLowerCase();
        const offset = (page - 1) * limit;
        const cNumber = query.C_Number ? parseInt(query.C_Number) : undefined;
        const cName = query.C_Name?.trim() || '';
        // Find customer by C_Number or C_Name if provided
        let selectedCustomer = null;
        if (cNumber) {
            selectedCustomer = await customer_model_1.Customer.findOne({
                where: { C_Number: cNumber },
                attributes: ['C_Number', 'C_Name']
            });
        }
        else if (cName) {
            selectedCustomer = await customer_model_1.Customer.findOne({
                where: { C_Name: cName },
                attributes: ['C_Number', 'C_Name']
            });
        }
        // If search is provided and no customer is selected, try to find customer by search
        let searchUsedForCustomerSelection = false;
        if (!selectedCustomer && search) {
            // Try to find customer by C_Number if search is numeric
            if (!isNaN(Number(search))) {
                selectedCustomer = await customer_model_1.Customer.findOne({
                    where: { C_Number: parseInt(search) },
                    attributes: ['C_Number', 'C_Name']
                });
                if (selectedCustomer) {
                    searchUsedForCustomerSelection = true;
                }
            }
            // If not found by number, try to find by name
            if (!selectedCustomer) {
                selectedCustomer = await customer_model_1.Customer.findOne({
                    where: {
                        C_Name: {
                            [sequelize_1.Op.like]: `%${search}%`
                        }
                    },
                    attributes: ['C_Number', 'C_Name']
                });
                if (selectedCustomer) {
                    searchUsedForCustomerSelection = true;
                }
            }
        }
        // No data should be visible unless a customer is selected
        if (!selectedCustomer) {
            return {
                totalCount: 0,
                page,
                limit,
                currentDue: 0,
                accountReceivablesList: [],
            };
        }
        const whereCondition = {
            C_Number: selectedCustomer.C_Number,
        };
        if (tab === 'payments') {
            whereCondition.AR_Type = 'C';
        }
        else if (tab === 'charges') {
            whereCondition.AR_Type = { [sequelize_1.Op.in]: ['I', 'A', 'R'] };
        }
        else if (tab === 'refunds') {
            whereCondition.AR_Type = { [sequelize_1.Op.in]: ['C', 'R'] };
        }
        const searchConditions = [];
        // Only apply search conditions if search wasn't used for customer selection
        if (search && !searchUsedForCustomerSelection) {
            const mappedTypes = {
                invoice: 'I',
                adjustments: 'A',
                return: 'R',
                credit: 'C',
            };
            const matchType = Object.entries(mappedTypes).find(([key]) => key.startsWith(search.toLowerCase()));
            searchConditions.push({ AR_Ref: { [sequelize_1.Op.like]: `%${search}%` } });
            if (!isNaN(Number(search))) {
                searchConditions.push({ Invoice_Number: { [sequelize_1.Op.like]: `%${search}%` } });
                searchConditions.push({ C_Number: { [sequelize_1.Op.like]: `%${search}%` } });
            }
            // Search by Customer Name
            searchConditions.push(sequelize_1.Sequelize.where(sequelize_1.Sequelize.fn('LOWER', sequelize_1.Sequelize.col('customer.C_Name')), { [sequelize_1.Op.like]: `%${search.toLowerCase()}%` }));
            if (matchType) {
                searchConditions.push({ AR_Type: matchType[1] });
            }
            if (tab === 'payments') {
                searchConditions.push(sequelize_1.Sequelize.where(sequelize_1.Sequelize.fn('LOWER', sequelize_1.Sequelize.col('arDefinition.AR_SubTypeRef')), { [sequelize_1.Op.like]: `%${search.toLowerCase()}%` }));
            }
            if (tab !== 'refunds' && searchConditions.length > 0) {
                whereCondition[sequelize_1.Op.or] = searchConditions;
            }
        }
        const include = [
            {
                model: customer_model_1.Customer,
                as: 'customer',
                attributes: ['C_Number', 'C_Name'],
            },
        ];
        if (tab === 'payments') {
            include.push({
                model: arDefinitions_model_1.ARDefinitions,
                as: 'arDefinition',
                required: false,
                attributes: ['AR_SubTypeRef'],
            });
        }
        if (tab === 'refunds') {
            include.push({
                model: arDetails_model_1.ARDetails,
                as: 'details',
                required: false,
                include: [
                    {
                        model: custReceivables_model_1.CustReceivables,
                        as: 'invoiceTransaction',
                        required: false,
                        attributes: ['Invoice_Number'],
                    },
                ],
            });
        }
        const result = await custReceivables_model_1.CustReceivables.findAndCountAll({
            where: whereCondition,
            limit,
            offset,
            order: [['AR_CheckDate', 'DESC']],
            attributes: [
                'P_Number',
                'AR_Type',
                'AR_SubType',
                'AR_Ref',
                'AR_Amount',
                'AR_Applied',
                'AR_Date',
                'AR_CheckDate',
                'Invoice_Number',
                'C_Number',
            ],
            include,
        });
        const totalCount = result.count;
        const rawRows = result.rows;
        let rows = rawRows;
        // Additional filter for refunds tab if search is applied (but not used for customer selection)
        if (tab === 'refunds' && search && !searchUsedForCustomerSelection) {
            const searchLower = search.toLowerCase();
            const searchNumber = !isNaN(Number(search)) ? Number(search) : null;
            const mappedTypes = {
                credit: 'C',
                return: 'R',
            };
            const matchType = Object.entries(mappedTypes).find(([label]) => label.startsWith(searchLower));
            rows = rows.filter((row) => {
                const mainMatch = (searchNumber !== null && row.Invoice_Number?.toString().includes(search)) ||
                    (searchNumber !== null && row.C_Number?.toString().includes(search)) ||
                    (row.customer?.C_Name?.toLowerCase().includes(searchLower)) || // ✅ Customer Name match
                    (row.AR_Ref && row.AR_Ref.toLowerCase().includes(searchLower)) ||
                    (matchType && row.AR_Type === matchType[1]);
                const detailsMatch = row.details?.some((detail) => (searchNumber !== null && detail.P_Number_AppliedTo?.toString().includes(search)) ||
                    (searchNumber !== null && detail.invoiceTransaction?.Invoice_Number?.toString().includes(search)));
                return mainMatch || detailsMatch;
            });
        }
        const accountReceivablesList = rows.map((item) => {
            const amount = Number(item.AR_Amount || 0);
            const applied = Number(item.AR_Applied || 0);
            const balance = amount - applied;
            if (tab === 'payments') {
                const subType = item.arDefinition?.AR_SubTypeRef?.trim() || 'N/A';
                const reference = (item.AR_Ref && item.AR_Ref !== '0' ? item.AR_Ref : '') ||
                    (item.Invoice_Number && item.Invoice_Number !== 0 ? item.Invoice_Number.toString() : '0');
                return {
                    subType,
                    reference,
                    amount: amount.toFixed(2),
                    applied: applied.toFixed(2),
                    balance: balance.toFixed(2),
                    postingDate: item.AR_CheckDate || item.AR_Date || null,
                };
            }
            if (tab === 'charges') {
                let typeLabel = 'Other';
                if (item.AR_Type === 'I')
                    typeLabel = 'Invoice';
                else if (item.AR_Type === 'A')
                    typeLabel = 'Adjustments';
                else if (item.AR_Type === 'R')
                    typeLabel = 'Return';
                return {
                    type: typeLabel,
                    invoiceNumber: item.Invoice_Number || 0,
                    invoiceAmount: amount.toFixed(2),
                    invoiceDue: balance.toFixed(2),
                    invoiceDate: item.AR_Date,
                };
            }
            if (tab === 'refunds') {
                let typeLabel = 'Other';
                if (item.AR_Type === 'C')
                    typeLabel = 'Credit';
                else if (item.AR_Type === 'R')
                    typeLabel = 'Return';
                const firstDetail = item.details?.[0];
                const invoiceNum = firstDetail?.invoiceTransaction?.Invoice_Number ||
                    firstDetail?.P_Number_AppliedTo ||
                    item.Invoice_Number || 0;
                return {
                    type: typeLabel,
                    invoiceNumber: invoiceNum,
                    invoiceAmount: amount.toFixed(2),
                    invoiceDue: balance.toFixed(2),
                    invoiceDate: item.AR_Date,
                };
            }
            return {};
        });
        // Calculate total current due
        const dueWhereCondition = {
            AR_Type: whereCondition.AR_Type,
            C_Number: selectedCustomer.C_Number,
        };
        const allDueRecords = await custReceivables_model_1.CustReceivables.findAll({
            where: dueWhereCondition,
            attributes: ['AR_Amount', 'AR_Applied'],
        });
        const totalDue = allDueRecords.reduce((sum, rec) => {
            const amt = Number(rec.AR_Amount || 0);
            const app = Number(rec.AR_Applied || 0);
            return sum + (amt - app);
        }, 0);
        const currentDue = Number(totalDue.toFixed(2));
        return {
            totalCount: (tab === 'refunds' && search && !searchUsedForCustomerSelection) ? rows.length : totalCount,
            page,
            limit,
            currentDue,
            accountReceivablesList,
        };
    }
    async getBannerInfo(id) {
        const banner = await banner_model_1.default.findOne({
            where: { id: id }
        });
        return banner;
    }
    async getRetailerList(id) {
        const retailer = await customer_model_1.Customer.findOne({
            where: {
                C_Number: id
            },
            attributes: [
                'C_Number',
                'C_Name',
                'C_Email',
            ]
        });
        return retailer;
    }
    async createUser(body) {
        body.firstName = body.firstName.trim();
        body.lastName = body.lastName.trim();
        const existingUser = await users_model_1.WebUsers.findOne({
            where: {
                firstName: body.firstName,
                lastName: body.lastName,
                isActive: true,
            },
        });
        if (existingUser) {
            throw new AppError_1.AppError(constants_1.Manager.USER_ALREADY_EXISTS, 400);
        }
        const checkEmail = await users_model_1.WebUsers.findOne({
            where: { email: body.email }
        });
        if (checkEmail) {
            throw new AppError_1.AppError(constants_1.Manager.EMAIL_ALREADY_EXISTS, 400);
        }
        const password = (0, helper_1.generateRandomString)(9);
        const hashedPassword = await (0, helper_1.hashPassword)(password);
        body.password = hashedPassword;
        const companyName = await distributor_model_1.Distributor.findOne({ attributes: ["D_Name"] });
        const user = await users_model_1.WebUsers.create(body);
        const htmlContent = (0, emails_1.generateNewCredentialsEmail)(body.firstName + " " + body.lastName, body.email, password);
        await (0, sendMail_1.sendEmail)({
            to: body.email,
            subject: `Welcome to ${companyName?.D_Name} – Your Account is Ready!`,
            html: htmlContent,
        });
        return user;
    }
    async updateUser(id, body) {
        const updateUser = await users_model_1.WebUsers.update(body, {
            where: { id: id }
        });
        return updateUser;
    }
    async getUserList(query) {
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        const search = query.search || '';
        const whereCondition = {
            isActive: true,
        };
        if (search) {
            whereCondition[sequelize_1.Op.or] = [
                { email: { [sequelize_1.Op.like]: `%${search}%` } },
                { firstName: { [sequelize_1.Op.like]: `%${search}%` } },
                { lastName: { [sequelize_1.Op.like]: `%${search}%` } },
            ];
        }
        const { count: totalCount, rows: userList } = await users_model_1.WebUsers.findAndCountAll({
            where: whereCondition,
            limit,
            offset: (page - 1) * limit,
            order: [['createdAt', 'DESC']],
        });
        const userListWithSalesRep = await Promise.all(userList.map(async (user) => {
            const salesRep = await this.getSalesRepUser(Number(user.salesRepNumber));
            return {
                ...user.dataValues,
                salesRep: salesRep ? { S_Number: salesRep.S_Number, S_Desc: salesRep.S_Desc } : null,
            };
        }));
        return {
            totalCount,
            page,
            limit,
            userListWithSalesRep,
        };
    }
    async createRolePermissions(body) {
        const { userId, permissions } = body;
        const payload = permissions.map((perm) => ({
            userId,
            module: perm.module,
            add: perm.add || false,
            edit: perm.edit || false,
            delete: perm.delete || false,
            view: perm.view || false,
            path: perm.path, // Ensure path is a string
            status: true,
            isActive: true,
        }));
        const data = await rolesPermission_model_1.RolePermission.bulkCreate(payload);
        return data;
    }
    ;
    async updateRolePermissions(body) {
        const { permissions } = body;
        const updates = await Promise.all(permissions.map(async (perm) => {
            console.log(perm, "perm");
            const updated = await rolesPermission_model_1.RolePermission.update(perm, {
                where: {
                    id: Number(perm.id),
                },
            });
            return updated;
        }));
        return updates;
    }
    async getUserRolePermissions(userId) {
        const permissions = await rolesPermission_model_1.RolePermission.findAll({
            where: { userId, isActive: true },
        });
        if (!permissions || permissions.length === 0) {
            return false;
        }
        return permissions;
    }
    async updateSalesRepSetting(body) {
        return await setting_model_1.default.update(body, { where: {} });
    }
    async updateRetailerSetting(body) {
        console.log(body, 'body--->');
        return await setting_model_1.default.update(body, { where: {} });
    }
    async updateItemGlobalSetting(body) {
        await setting_model_1.default.update(body, { where: {} });
        return await retailer_model_1.Retailer.update({
            maxOrderLimit: body.itemGlobal.maxOrderLimit,
            minOrderAmount: body.itemGlobal.MiniMumOrderAmount,
        }, { where: {} });
    }
    async updateWarehouseProfileSetting(body) {
        return await setting_model_1.default.update(body, { where: {} });
    }
    async getWarehouseSetting() {
        const setting = await setting_model_1.default.findOne({}); // Assuming only one global setting row
        if (!setting) {
            throw new AppError_1.AppError('Warehouse settings not found', 404);
        }
        return setting;
    }
    async getOrderHistory(query) {
        // Handle query parameters with potential trailing spaces
        const page = Number(query.page || query['page ']) || 1;
        const limit = Number(query.limit || query['limit ']) || 10;
        const customerNumber = query.customerNumber || query['customerNumber '];
        const offset = (page - 1) * limit;
        // Build where condition
        const whereCondition = {};
        if (customerNumber) {
            whereCondition.C_Number = Number(customerNumber);
        }
        // First, get the order headers with pagination
        const { count: totalCount, rows: orderList } = await orderHeader_model_1.OrderHeader.findAndCountAll({
            attributes: [
                'Order_Number',
                'C_Number',
                'Order_Source',
                'Order_Date'
            ],
            where: whereCondition,
            include: [
                {
                    model: customer_model_1.Customer,
                    as: 'customer',
                    attributes: ['C_Name', 'C_Address', 'C_City', 'C_State', 'C_Zip', 'C_Country'],
                    required: false,
                    include: [
                        {
                            model: customerRoutes_model_1.CustomerRoute,
                            as: 'Routes',
                            attributes: ['Route_Number', 'Stop_Number'],
                            required: false
                        }
                    ]
                }
            ],
            order: [['Order_Number', 'DESC']],
            limit,
            offset,
        });
        // Get the order numbers to fetch quantities
        const orderNumbers = orderList.map((order) => order.Order_Number);
        // Get total quantities for these orders
        let quantityMap = new Map();
        if (orderNumbers.length > 0) {
            const quantityResults = await orderDetail_model_1.OrderDetail.findAll({
                attributes: [
                    'Order_Number',
                    [sequelize_1.Sequelize.fn('SUM', sequelize_1.Sequelize.col('Quantity_Ordered')), 'totalQuantity']
                ],
                where: {
                    Order_Number: { [sequelize_1.Op.in]: orderNumbers }
                },
                group: ['Order_Number'],
                raw: true
            });
            // Create a map for quick lookup
            quantityResults.forEach((result) => {
                quantityMap.set(result.Order_Number, Number(result.totalQuantity || 0));
            });
        }
        // Format the response
        const formattedOrderList = orderList.map((order) => {
            // Map Order_Source to readable names
            let orderSourceName = 'ERP';
            if (order.Order_Source === 13) {
                orderSourceName = 'Web';
            }
            else if (order.Order_Source === 12) {
                orderSourceName = 'App';
            }
            const route = order.customer?.Routes?.[0];
            return {
                Order_Number: order.Order_Number,
                C_Number: order.C_Number,
                Order_Source: order.Order_Source,
                Order_Source_Name: orderSourceName,
                Order_Date: order.Order_Date,
                customerName: order.customer?.C_Name || 'N/A',
                address: order.customer?.C_Address || 'N/A',
                city: order.customer?.C_City || 'N/A',
                state: order.customer?.C_State || 'N/A',
                zip: order.customer?.C_Zip || 'N/A',
                country: order.customer?.C_Country || 'N/A',
                route: route?.Route_Number ?? null,
                stop: route?.Stop_Number ?? null,
                totalQuantityOrdered: quantityMap.get(order.Order_Number) || 0
            };
        });
        return {
            totalCount,
            page,
            limit,
            totalPages: Math.ceil(Number(totalCount) / Number(limit)),
            orderList: formattedOrderList,
        };
    }
    async getOrderHistoryByOrderNumber(orderNumber, query) {
        let { page = 1, limit = 10 } = query;
        page = Number(query.page || query['page ']) || 1;
        limit = Number(query.limit || query['limit ']) || 10;
        const offset = (page - 1) * limit;
        const orderHeader = await orderHeader_model_1.OrderHeader.findByPk(orderNumber, {
            attributes: [
                'Order_Number',
                'Order_Date',
                'User_ID',
                'Order_Source',
                'Delivery_Charge'
            ]
        });
        const totalCount = await orderDetail_model_1.OrderDetail.count({
            where: { Order_Number: orderNumber }
        });
        // Get order details with pagination
        const orderDetails = await orderDetail_model_1.OrderDetail.findAll({
            where: { Order_Number: orderNumber },
            attributes: [
                'Order_Number',
                'Line_Number',
                'Item_Number',
                'Sales_Category',
                'OTP_Number',
                'Quantity_Ordered',
                'Quantity_Shipped',
                'Pack',
                'Price',
                'Price_Reference',
                'Retail',
                'NetCost',
                'BaseCost',
                'Invoice_Cost',
                'AvgCost',
                'OTP_Amount_State',
                'OTP_Amount_County',
                'OTP_Amount_City',
                'DepositAmount',
                'Price_Subclass',
                'OffInvoice_Amount',
                'Taxable',
                'EBT',
                'Points',
                'STAMP_Qty',
                'ItemDescription',
                'CaseWeight',
                'CaseCount',
                'CasesPerPallet'
            ],
            include: [
                {
                    model: inventory_model_1.Inventory,
                    as: 'inventory',
                    attributes: [
                        'Item_Number',
                        'Description',
                        'Pack',
                        'CaseCount',
                        'UOM'
                    ],
                    required: false,
                    include: [
                        {
                            model: inventoryUpc_model_1.InventoryUPC,
                            as: 'UPCList',
                            attributes: ['UPC_Number'],
                            where: {
                                Status: 0,
                            },
                            required: false,
                        }
                    ]
                }
            ],
            order: [['Line_Number', 'ASC']],
            limit,
            offset
        });
        // Calculate total price, discount, and deposit
        let totalPrice = 0;
        let totalDiscount = 0;
        let totalDeposit = 0;
        for (const detail of orderDetails) {
            const price = Number(detail.Price || 0);
            const otpAmount = Number(detail.OTP_Amount_State || 0);
            const quantity = Number(detail.Quantity_Ordered || 0);
            totalPrice += (price + otpAmount) * quantity;
            totalDiscount += Number(detail.OffInvoice_Amount || 0);
            totalDeposit += Number(detail.DepositAmount || 0);
        }
        // Get product images for each item
        const orderDetailsWithImages = await Promise.all(orderDetails.map(async (detail) => {
            const productImage = await product_model_1.ProductImage.findOne({
                where: {
                    product_number: detail.Item_Number.toString(),
                    isAllow: true
                },
            });
            return {
                ...detail.toJSON(),
                isDistributorImageShow: productImage?.isAllow ?? false,
                distributorImage: productImage?.img_url || null,
                masterImage: `${process.env.AZUREIMAGESERVER}${detail.inventory?.UPCList?.[0]?.UPC_Number}.jpg`,
            };
        }));
        return {
            orderHeader: {
                ...orderHeader?.toJSON(),
                Total_Price: totalPrice,
                Total_Discount: totalDiscount,
                Total_Deposit: totalDeposit
            },
            totalCount,
            page,
            limit,
            totalPages: Math.ceil(totalCount / limit),
            data: orderDetailsWithImages
        };
    }
    async getHomeSetting() {
        const homeSetting = await homeSetting_model_1.default.findOne({
            where: {}
        });
        return homeSetting;
    }
    async updateHomeSetting(body) {
        return await homeSetting_model_1.default.update(body, { where: {} });
    }
    async getProductInformation(body) {
        if (!body.isMultiple) {
            const upc = await inventoryUpc_model_1.InventoryUPC.findOne({
                where: {
                    UPC_Number: body.upcNumber
                }
            });
            const product = await inventory_model_1.Inventory.findOne({
                where: {
                    Item_Number: upc?.Item_Number
                },
                include: [
                    {
                        model: salesCategory_model_1.SalesCategory,
                        as: 'SalesCategory', // 👈 same as your association
                        attributes: ['Sales_Category', 'Category_Desc'], // specify the fields you want
                    },
                    {
                        model: priceClass_model_1.PriceClass,
                        as: 'PriceClass', // 👈 same as your association
                        attributes: ['Price_Class', 'Class_Desc'], // specify the fields you want
                    }
                ]
            });
            return product;
        }
        else {
            const upc = await inventoryUpc_model_1.InventoryUPC.findAll({
                where: {
                    UPC_Number: {
                        [sequelize_1.Op.in]: body.arrayOfUpc
                    }
                }
            });
            const product = await inventory_model_1.Inventory.findAll({
                where: {
                    Item_Number: {
                        [sequelize_1.Op.in]: upc.map((item) => item.Item_Number)
                    }
                },
                include: [
                    {
                        model: salesCategory_model_1.SalesCategory,
                        as: 'SalesCategory',
                        attributes: ['Sales_Category', 'Category_Desc'],
                    },
                    {
                        model: priceClass_model_1.PriceClass,
                        as: 'PriceClass',
                        attributes: ['Price_Class', 'Class_Desc'],
                    }
                ]
            });
            return product;
        }
    }
    async getOrderDeliveryStatus(orderNumber) {
        const status = await orderHeader_model_1.OrderHeader.findOne({
            where: {
                Order_Number: orderNumber
            },
            attributes: ['Picklist_Printed', 'Order_Date', 'Picklist_Time', 'POS_Cash', 'POS_Check', 'POS_Credit', 'POS_Debit', 'POS_Other', 'POS_House', 'POS_Time']
        });
        if (!status) {
            return {
                status: 'Order Not Found',
                time: null
            };
        }
        // Check if any POS field has a value (Order Packed)
        const posFields = ['POS_Cash', 'POS_Check', 'POS_Credit', 'POS_Debit', 'POS_Other', 'POS_House'];
        const hasPosValue = posFields.some(field => status[field] && status[field] > 0);
        if (hasPosValue) {
            return [
                {
                    status: 'Order Packed',
                    no: 2,
                    time: status.POS_Time,
                    active: true
                },
                {
                    status: 'Picklist Print',
                    no: 1,
                    time: null,
                    active: false
                },
                {
                    status: 'Order Placed',
                    no: 0,
                    time: null,
                    active: false
                }
            ];
        }
        // Check if Picklist_Printed is true (Picklist Print)
        if (status.Picklist_Printed) {
            return [
                {
                    status: 'Order Packed',
                    no: 2,
                    time: null,
                    active: false
                },
                {
                    status: 'Picklist Print',
                    no: 1,
                    time: status.Picklist_Time,
                    active: true
                },
                {
                    status: 'Order Placed',
                    no: 0,
                    time: null,
                    active: false
                }
            ];
        }
        // Default case - Order Placed
        return [
            {
                status: 'Order Packed',
                no: 2,
                time: null,
                active: false
            },
            {
                status: 'Picklist Print',
                no: 1,
                time: null,
                active: false
            },
            {
                status: 'Order Placed',
                no: 0,
                time: status.Order_Date,
                active: true
            }
        ];
    }
    // helperfucntion
    async getSalesRepUser(id) {
        const user = await salesrep_model_1.SalesRep.findByPk(id, {
            attributes: ['S_Number', 'S_Desc'],
        });
        return user;
    }
    async getAccountReceivableTotals() {
        const [charges, payments, credit] = await Promise.all([
            custReceivables_model_1.CustReceivables.sum('AR_Amount', {
                where: { AR_Type: { [sequelize_1.Op.in]: ['I', 'A', 'R'] } },
            }),
            custReceivables_model_1.CustReceivables.sum('AR_Amount', {
                where: { AR_Type: 'C' },
            }),
            custReceivables_model_1.CustReceivables.sum('AR_Amount', {
                where: { AR_Type: 'R' },
            }),
        ]);
        return {
            totalCharges: Number(charges || 0),
            totalCredit: Number(credit || 0),
            totalPayments: Number(payments || 0),
        };
    }
    async uploadWarehouseImage(req) {
        const file = req.file;
        const { wareHouseName } = req.user;
        if (!file) {
            throw new AppError_1.AppError(constants_1.AuthMessage.FILE_NOT_FOUND, 400);
        }
        const result = await (0, azureUploader_1.uploadFileToAzure)(file.buffer, file.originalname, file.mimetype, wareHouseName);
        if (!result.success) {
            throw new AppError_1.AppError(result.error || constants_1.AuthMessage.FILE_NOT_FOUND, 500);
        }
        await setting_model_1.default.update({ warehouseImage: result.url }, { where: {} });
        return { success: true, imageUrl: result.url };
    }
    async getWarehouseContactDetails() {
        const warehouseSetting = await wareHouseSetting_model_1.WarehouseSetting.findOne({});
        return warehouseSetting;
    }
    // ItemLimit CRUD methods
    async createItemLimit(body) {
        // Check if item limit already exists for this item number
        const existingItemLimit = await itemLimit_model_1.ItemLimit.findOne({
            where: { Item_Number: body.Item_Number }
        });
        if (existingItemLimit) {
            throw new AppError_1.AppError(constants_1.Manager.ITEM_LIMIT_ALREADY_EXISTS, 400);
        }
        const itemLimit = await itemLimit_model_1.ItemLimit.create(body);
        return itemLimit;
    }
    async getItemLimitById(id) {
        const itemLimit = await itemLimit_model_1.ItemLimit.findByPk(id);
        if (!itemLimit) {
            throw new AppError_1.AppError(constants_1.Manager.ITEM_LIMIT_NOT_FOUND, 404);
        }
        return itemLimit;
    }
    async getItemLimitByItemNumber(itemNumber) {
        const itemLimit = await itemLimit_model_1.ItemLimit.findOne({
            where: { Item_Number: itemNumber }
        });
        if (!itemLimit) {
            throw new AppError_1.AppError(constants_1.Manager.ITEM_LIMIT_NOT_FOUND, 404);
        }
        return itemLimit;
    }
    async getAllItemLimits(query) {
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        const search = query.search || '';
        const whereCondition = search
            ? {
                [sequelize_1.Op.or]: [
                    { Item_Number: { [sequelize_1.Op.like]: `%${search}%` } },
                ],
            }
            : {};
        const { count: totalCount, rows: itemLimits } = await itemLimit_model_1.ItemLimit.findAndCountAll({
            where: whereCondition,
            limit,
            offset: (page - 1) * limit,
            order: [['id', 'DESC']],
        });
        return {
            totalCount,
            page,
            limit,
            itemLimits,
        };
    }
    async updateItemLimit(id, body) {
        const itemLimit = await itemLimit_model_1.ItemLimit.findByPk(id);
        if (!itemLimit) {
            throw new AppError_1.AppError(constants_1.Manager.ITEM_LIMIT_NOT_FOUND, 404);
        }
        // If Item_Number is being updated, check if it already exists for another record
        if (body.Item_Number && body.Item_Number !== itemLimit.Item_Number) {
            const existingItemLimit = await itemLimit_model_1.ItemLimit.findOne({
                where: {
                    Item_Number: body.Item_Number,
                    id: { [sequelize_1.Op.ne]: id } // Exclude current record
                }
            });
            if (existingItemLimit) {
                throw new AppError_1.AppError(constants_1.Manager.ITEM_LIMIT_ALREADY_EXISTS, 400);
            }
        }
        await itemLimit.update(body);
        return itemLimit;
    }
    async deleteItemLimit(id) {
        const itemLimit = await itemLimit_model_1.ItemLimit.findByPk(id);
        if (!itemLimit) {
            throw new AppError_1.AppError(constants_1.Manager.ITEM_LIMIT_NOT_FOUND, 404);
        }
        await itemLimit.destroy();
        return { success: true, message: 'Item limit deleted successfully' };
    }
    // NotificationScheduler CRUD methods
    async createNotificationScheduler(body) {
        const notification = await notificationSchedular_model_1.NotificationScheduler.create({
            userId: body.userId,
            title: body.title,
            description: body.description,
            date: body.date,
            time: body.time,
            isActive: body.isActive ?? true,
            isExpire: false
        });
        return notification;
    }
    async getAllNotificationSchedulers(query) {
        let { page = 1, limit = 10, search, isExpire, date } = query;
        const offset = (page - 1) * limit;
        page = parseInt(page.toString());
        limit = parseInt(limit.toString());
        const whereClause = {
            isActive: true
        };
        if (search) {
            whereClause[sequelize_1.Op.or] = [
                { title: { [sequelize_1.Op.iLike]: `%${search}%` } },
                { description: { [sequelize_1.Op.iLike]: `%${search}%` } }
            ];
        }
        if (isExpire !== undefined) {
            whereClause.isExpire = isExpire;
        }
        if (date) {
            whereClause.date = date;
        }
        const { count, rows } = await notificationSchedular_model_1.NotificationScheduler.findAndCountAll({
            where: whereClause,
            limit: parseInt(limit.toString()),
            offset,
            order: [['createdAt', 'DESC']]
        });
        return {
            notifications: rows,
            pagination: {
                page: parseInt(page.toString()),
                limit: parseInt(limit.toString()),
                total: count,
                totalPages: Math.ceil(count / parseInt(limit.toString()))
            }
        };
    }
    async getNotificationSchedulerById(id) {
        const notification = await notificationSchedular_model_1.NotificationScheduler.findByPk(id);
        if (!notification) {
            throw new AppError_1.AppError('Notification scheduler not found', 404);
        }
        return notification;
    }
    async updateNotificationScheduler(id, body) {
        const notification = await notificationSchedular_model_1.NotificationScheduler.findByPk(id);
        if (!notification) {
            throw new AppError_1.AppError('Notification scheduler not found', 404);
        }
        // If updating date/time, ensure it's not in the past
        if (body.date || body.time) {
            const updateDate = body.date || notification.date;
            const updateTime = body.time || notification.time;
            const scheduledDateTime = new Date(`${updateDate}T${updateTime}`);
            if (scheduledDateTime <= new Date()) {
                throw new AppError_1.AppError('Scheduled date and time cannot be in the past', 400);
            }
        }
        await notification.update(body);
        return notification;
    }
    async deleteNotificationScheduler(id) {
        const notification = await notificationSchedular_model_1.NotificationScheduler.findByPk(id);
        if (!notification) {
            throw new AppError_1.AppError('Notification scheduler not found', 404);
        }
        await notification.destroy();
        return { message: 'Notification scheduler deleted successfully' };
    }
    async getNotificationSchedulersByUser(userId, query) {
        const { page = 1, limit = 10 } = query;
        const offset = (page - 1) * limit;
        const { count, rows } = await notificationSchedular_model_1.NotificationScheduler.findAndCountAll({
            where: {
                userId: {
                    [sequelize_1.Op.contains]: [userId]
                }
            },
            limit: parseInt(limit.toString()),
            offset,
            order: [['date', 'ASC'], ['time', 'ASC']]
        });
        return {
            notifications: rows,
            pagination: {
                page: parseInt(page.toString()),
                limit: parseInt(limit.toString()),
                total: count,
                totalPages: Math.ceil(count / parseInt(limit.toString()))
            }
        };
    }
    async toggleNotificationSchedulerStatus(id) {
        const notification = await notificationSchedular_model_1.NotificationScheduler.findByPk(id);
        if (!notification) {
            throw new AppError_1.AppError('Notification scheduler not found', 404);
        }
        await notification.update({
            isActive: !notification.isActive
        });
        return notification;
    }
    async setCustomerLimit(body, id) {
        const { maxOrderLimit, minOrderAmount } = body;
        const customer = await retailer_model_1.Retailer.findOne({
            where: {
                Customer_Number: id
            }
        });
        if (!customer) {
            throw new AppError_1.AppError('Customer not register in the system', 404);
        }
        const updateCustomer = await retailer_model_1.Retailer.update({
            maxOrderLimit,
            minOrderAmount
        }, { where: { Customer_Number: id } });
        return updateCustomer;
    }
    async getSupportTicket(query, status) {
        const { page = 1, limit = 10 } = query;
        const offset = (page - 1) * limit;
        const { count, rows } = await supportTicket_model_1.SupportTicket.findAndCountAll({
            where: { status },
            limit,
            offset
        });
        const supportTicketWithCustomer = await Promise.all(rows.map(async (ticket) => {
            const customer = await customer_model_1.Customer.findByPk(ticket.C_Number, { attributes: ['C_Name', 'C_Number'] });
            return {
                ...ticket.toJSON(),
                customer
            };
        }));
        return {
            totalCount: count,
            page,
            limit,
            totalPages: Math.ceil(count / limit),
            data: supportTicketWithCustomer
        };
    }
    async updateSupportTicket(id, body) {
        const supportTicket = await supportTicket_model_1.SupportTicket.findByPk(id);
        if (!supportTicket) {
            throw new AppError_1.AppError('Support ticket not found', 404);
        }
        const [customer, distributor] = await Promise.all([
            customer_model_1.Customer.findByPk(supportTicket.C_Number, {
                attributes: ['C_Email', 'C_Name', 'C_Number']
            }),
            distributor_model_1.Distributor.findOne()
        ]);
        if (body.status !== 'resolved') {
            body.completeNote = null;
        }
        const updatedSupportTicket = await supportTicket.update(body);
        this.sendSupportTicketEmails(updatedSupportTicket, customer, distributor);
        return updatedSupportTicket;
    }
    async sendSupportTicketEmails(supportTicket, customer, distributor) {
        try {
            const { id, subject, description, status } = supportTicket;
            const emailJobs = [];
            if (customer?.C_Email) {
                const customerHtml = (0, emails_1.generateSupportTicketEmail)(id, subject, description, status);
                emailJobs.push((0, sendMail_1.sendEmail)({
                    to: customer.C_Email,
                    subject: `Support Ticket #${id}`,
                    html: customerHtml
                }));
            }
            if (distributor?.D_Email) {
                const distributorHtml = (0, emails_1.generateSupportTicketForDistributor)(id, subject, description, status, customer?.C_Name, customer?.C_Number);
                emailJobs.push((0, sendMail_1.sendEmail)({
                    to: distributor.D_Email,
                    subject: `Support Ticket #${id}`,
                    html: distributorHtml
                }));
            }
            await Promise.allSettled(emailJobs);
        }
        catch (error) {
            console.error(`Email sending failed for Support Ticket #${supportTicket.id}:`, error);
            // Optional: log to external logger / retry queue
        }
    }
    // Link CRUD methods
    async createLink(body, req) {
        const file = req.file;
        if (!file) {
            throw new AppError_1.AppError(constants_1.Manager.LINK_IMAGE_REQUIRED, 400);
        }
        const { wareHouseName } = req.user;
        const fileUrl = await (0, azureUploader_1.uploadFileToAzure)(file.buffer, file.originalname, file.mimetype, wareHouseName || 'links');
        const linkData = {
            name: body.name,
            description: body.description || '',
            logo: fileUrl.url || '',
            url: body.url,
            isActive: true,
            status: true
        };
        const link = await links_model_1.Link.create(linkData);
        return link;
    }
    async getLinkById(id) {
        const link = await links_model_1.Link.findByPk(id);
        if (!link) {
            throw new AppError_1.AppError(constants_1.Manager.LINK_NOT_FOUND, 404);
        }
        return link;
    }
    async getAllLinks(query) {
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        const search = query.search || '';
        const isActive = query.isActive;
        const whereCondition = {};
        if (search) {
            whereCondition[sequelize_1.Op.or] = [
                { name: { [sequelize_1.Op.iLike]: `%${search}%` } },
                { description: { [sequelize_1.Op.iLike]: `%${search}%` } },
                { url: { [sequelize_1.Op.iLike]: `%${search}%` } }
            ];
        }
        if (isActive !== undefined) {
            whereCondition.isActive = isActive;
        }
        const { count: totalCount, rows: links } = await links_model_1.Link.findAndCountAll({
            where: whereCondition,
            limit,
            offset: (page - 1) * limit,
            order: [['createdAt', 'DESC']],
        });
        return {
            totalCount,
            page,
            limit,
            totalPages: Math.ceil(totalCount / limit),
            links,
        };
    }
    async updateLink(id, body, req) {
        const file = req.file;
        const { wareHouseName } = req.user;
        if (file) {
            const fileUrl = await (0, azureUploader_1.uploadFileToAzure)(file.buffer, file.originalname, file.mimetype, wareHouseName || 'links');
            body.logo = fileUrl.url || '';
        }
        const link = await links_model_1.Link.findByPk(id);
        if (!link) {
            throw new AppError_1.AppError(constants_1.Manager.LINK_NOT_FOUND, 404);
        }
        await link.update(body);
        return link;
    }
    async deleteLink(id) {
        const link = await links_model_1.Link.findByPk(id);
        if (!link) {
            throw new AppError_1.AppError(constants_1.Manager.LINK_NOT_FOUND, 404);
        }
        await link.destroy();
        return { success: true, message: constants_1.Manager.LINK_DELETED_SUCCESSFULLY };
    }
    async toggleLinkStatus(id) {
        const link = await links_model_1.Link.findByPk(id);
        if (!link) {
            throw new AppError_1.AppError(constants_1.Manager.LINK_NOT_FOUND, 404);
        }
        await link.update({
            isActive: !link.isActive
        });
        return link;
    }
    // Story CRUD methods
    async createStory(body, req) {
        const file = req.file;
        if (!file) {
            throw new AppError_1.AppError(constants_1.Manager.STORY_MEDIA_REQUIRED, 400);
        }
        const { wareHouseName } = req.user;
        const fileUrl = await (0, azureUploader_1.uploadFileToAzure)(file.buffer, file.originalname, file.mimetype, wareHouseName || 'stories');
        const storyData = {
            mediaUrl: fileUrl.url || '',
            mediaType: body.mediaType,
            caption: body.caption || '',
            expiresAt: (0, moment_1.default)().add(1, 'day').toDate(),
        };
        const story = await Story_model_1.Story.create(storyData);
        return story;
    }
    async getStoryById(id) {
        const story = await Story_model_1.Story.findByPk(id, {
            attributes: ['id', 'mediaUrl', 'mediaType', 'caption', 'expiresAt'],
            // findByPk ignores where; if you want this filter, use findOne({ where: { id, ... } })
            include: [
                {
                    association: 'views', // <-- matches hasMany alias
                    attributes: ['id', 'viewerId', 'viewedAt'],
                    separate: true, // keeps result size small if many views
                    order: [['viewedAt', 'DESC']]
                }
            ]
        });
        if (!story) {
            throw new AppError_1.AppError(constants_1.Manager.STORY_NOT_FOUND, 404);
        }
        return story;
    }
    async getAllStories(query) {
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        const search = query.search || '';
        const mediaType = query.mediaType;
        const whereCondition = {
            isActive: true,
            expiresAt: { [sequelize_1.Op.gt]: (0, moment_1.default)().toDate() }
        };
        if (search) {
            whereCondition[sequelize_1.Op.or] = [
                { caption: { [sequelize_1.Op.iLike]: `%${search}%` } }
            ];
        }
        if (mediaType) {
            whereCondition.mediaType = mediaType;
        }
        const { count: totalCount, rows: stories } = await Story_model_1.Story.findAndCountAll({
            where: whereCondition,
            include: [
                {
                    association: 'views',
                    attributes: ['id', 'viewerId', 'viewedAt'],
                    separate: true,
                    order: [['viewedAt', 'DESC']]
                }
            ],
            limit,
            offset: (page - 1) * limit,
            order: [['createdAt', 'DESC']],
        });
        const storyWithViewers = await Promise.all(stories.map(async (story) => {
            const viewers = await customer_model_1.Customer.findAll({
                where: { C_Number: story.views.map((v) => v.viewerId) }, // multiple IDs
                attributes: ['C_Name', 'C_Number']
            });
            return {
                ...story.toJSON(),
                viewers,
                viewsCount: story.views.length // total number of views
            };
        }));
        return {
            totalCount,
            page,
            limit,
            totalPages: Math.ceil(totalCount / limit),
            stories: storyWithViewers,
        };
    }
    async updateStory(id, body, req) {
        const file = req.file;
        const { wareHouseName } = req.user;
        const story = await Story_model_1.Story.findByPk(id);
        if (!story) {
            throw new AppError_1.AppError(constants_1.Manager.STORY_NOT_FOUND, 404);
        }
        if (file) {
            const fileUrl = await (0, azureUploader_1.uploadFileToAzure)(file.buffer, file.originalname, file.mimetype, wareHouseName || 'stories');
            body.mediaUrl = fileUrl.url || '';
        }
        await story.update(body);
        return story;
    }
    async deleteStory(id) {
        const story = await Story_model_1.Story.findByPk(id);
        if (!story) {
            throw new AppError_1.AppError(constants_1.Manager.STORY_NOT_FOUND, 404);
        }
        await story.destroy();
        return { success: true, message: constants_1.Manager.STORY_DELETED_SUCCESSFULLY };
    }
    async toggleStoryStatus(id) {
        const story = await Story_model_1.Story.findByPk(id);
        if (!story) {
            throw new AppError_1.AppError(constants_1.Manager.STORY_NOT_FOUND, 404);
        }
        await story.update({
            isActive: !story.isActive
        });
        return story;
    }
    // catalog
    async createRetailerProductCatalog(body, req) {
        const file = req.file;
        const { id } = req.user;
        if (!file) {
            throw new AppError_1.AppError(constants_1.Manager.RETAILER_PRODUCT_CATALOG_ATTACHMENT_REQUIRED, 400);
        }
        const { wareHouseName } = req.user;
        const fileUrl = await (0, azureUploader_1.uploadFileToAzure)(file.buffer, file.originalname, file.mimetype, wareHouseName || 'retailer-product-catalogs');
        const catalogData = {
            name: body.name,
            description: body.description || '',
            C_Number: id,
            status: true,
            attachment: fileUrl.url || '',
            isActive: true
        };
        const catalog = await retailerProductCatalog_model_1.RetailerProductCatalog.create(catalogData);
        return catalog;
    }
    async updateRetailerProductCatalog(id, body, req) {
        const file = req.file;
        const { wareHouseName } = req.user;
        if (file) {
            const fileUrl = await (0, azureUploader_1.uploadFileToAzure)(file.buffer, file.originalname, file.mimetype, wareHouseName || 'retailer-product-catalogs');
            body.attachment = fileUrl.url || '';
        }
        const catalog = await retailerProductCatalog_model_1.RetailerProductCatalog.findByPk(id);
        if (!catalog) {
            throw new AppError_1.AppError(constants_1.Manager.RETAILER_PRODUCT_CATALOG_NOT_FOUND, 404);
        }
        await catalog.update(body);
        return catalog;
    }
    async getAllRetailerProductCatalogs(query) {
        let { page = 1, limit = 10, search, isActive, status } = query;
        page = Number(page);
        limit = Number(limit);
        const offset = (page - 1) * limit;
        let whereClause = {};
        if (search) {
            whereClause[sequelize_1.Op.or] = [
                { name: { [sequelize_1.Op.like]: `%${search}%` } },
                { description: { [sequelize_1.Op.like]: `%${search}%` } },
                { status: { [sequelize_1.Op.like]: `%${search}%` } }
            ];
        }
        if (isActive !== undefined) {
            whereClause.isActive = isActive;
        }
        if (status) {
            whereClause.status = status;
        }
        const { count: totalCount, rows: catalogs } = await retailerProductCatalog_model_1.RetailerProductCatalog.findAndCountAll({
            where: whereClause,
            order: [['id', 'DESC']],
            limit,
            offset
        });
        return {
            totalCount,
            page,
            limit,
            totalPages: Math.ceil(totalCount / limit),
            catalogs
        };
    }
    async deleteRetailerProductCatalog(id) {
        const catalog = await retailerProductCatalog_model_1.RetailerProductCatalog.findByPk(id);
        if (!catalog) {
            throw new AppError_1.AppError(constants_1.Manager.RETAILER_PRODUCT_CATALOG_NOT_FOUND, 404);
        }
        await catalog.destroy();
        return { message: "Retailer product catalog deleted successfully" };
    }
    // WebView CRUD methods
    async createWebView(body, req) {
        const { section, order = 0 } = body;
        // Check if image is uploaded
        if (!req.file) {
            throw new AppError_1.AppError(constants_1.Manager.WEBVIEW_IMAGE_REQUIRED, 400);
        }
        // Upload image to Azure
        const uploadedImageUrl = await (0, azureUploader_1.uploadFileToAzure)(req.file.buffer, req.file.originalname, req.file.mimetype, 'webview');
        const webView = await WebView_model_1.default.create({
            section,
            image_url: uploadedImageUrl.url || '',
            isActive: true,
            order,
        });
        return webView;
    }
    async getWebViewById(id) {
        const webView = await WebView_model_1.default.findByPk(id);
        if (!webView) {
            throw new AppError_1.AppError(constants_1.Manager.WEBVIEW_NOT_FOUND, 404);
        }
        return webView;
    }
    async getAllWebViews(query) {
        const { page = 1, limit = 10, search, section, groupBySection = false } = query;
        const offset = (page - 1) * limit;
        const whereClause = {
            isActive: true
        };
        if (search) {
            whereClause[sequelize_1.Op.or] = [
                { section: { [sequelize_1.Op.iLike]: `%${search}%` } },
            ];
        }
        if (section) {
            whereClause.section = section;
        }
        // If grouping is requested, get all records without pagination
        // Regular paginated response
        const { count, rows } = await WebView_model_1.default.findAndCountAll({
            where: whereClause,
            order: [['order', 'ASC'], ['createdAt', 'DESC']],
            limit,
            offset,
        });
        return {
            webViews: rows,
            pagination: {
                total: count,
                page,
                limit,
                totalPages: Math.ceil(count / limit),
            },
        };
    }
    async updateWebView(id, body, req) {
        const webView = await WebView_model_1.default.findByPk(id);
        if (!webView) {
            throw new AppError_1.AppError(constants_1.Manager.WEBVIEW_NOT_FOUND, 404);
        }
        const updateData = { ...body };
        // Handle image upload if provided
        if (req.file) {
            const uploadedImageUrl = await (0, azureUploader_1.uploadFileToAzure)(req.file.buffer, req.file.originalname, req.file.mimetype, 'webview');
            updateData.image_url = uploadedImageUrl.url || '';
        }
        await webView.update(updateData);
        return webView;
    }
    async deleteWebView(id) {
        const webView = await WebView_model_1.default.findByPk(id);
        if (!webView) {
            throw new AppError_1.AppError(constants_1.Manager.WEBVIEW_NOT_FOUND, 404);
        }
        await webView.destroy();
        return { message: constants_1.Manager.WEBVIEW_DELETED_SUCCESSFULLY };
    }
    async getWebViewsBySection(section) {
        const webViews = await WebView_model_1.default.findAll({
            where: { section },
            order: [['order', 'ASC'], ['created_at', 'DESC']],
        });
        return webViews;
    }
    async getWebViewsGroupedBySection(query) {
        const { search, section } = query;
        const whereClause = {};
        if (search) {
            whereClause[sequelize_1.Op.or] = [
                { section: { [sequelize_1.Op.iLike]: `%${search}%` } },
            ];
        }
        if (section) {
            whereClause.section = section;
        }
        const { count, rows } = await WebView_model_1.default.findAndCountAll({
            where: whereClause,
            order: [['order', 'ASC'], ['created_at', 'DESC']],
        });
        // Group the results by section
        const grouped = {
            header: rows.filter(item => item.section === 'header'),
            middle: rows.filter(item => item.section === 'middle'),
            bottom: rows.filter(item => item.section === 'bottom'),
            pagination: {
                total: count,
                page: 1,
                limit: count,
                totalPages: 1,
            },
        };
        return grouped;
    }
    async getAllWebViewsGrouped() {
        const rows = await WebView_model_1.default.findAll({
            order: [['order', 'ASC'], ['created_at', 'DESC']],
        });
        // Group the results by section
        const grouped = {
            header: rows.filter(item => item.section === 'header'),
            middle: rows.filter(item => item.section === 'middle'),
            bottom: rows.filter(item => item.section === 'bottom'),
        };
        return grouped;
    }
}
exports.ManagerService = ManagerService;
