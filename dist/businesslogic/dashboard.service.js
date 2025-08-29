"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardService = void 0;
const homeSetting_model_1 = __importDefault(require("../models/postgres/homeSetting.model"));
const inventory_model_1 = require("../models/mmsql/inventory.model");
const orderDetail_model_1 = require("../models/mmsql/orderDetail.model");
const orderHeader_model_1 = require("../models/mmsql/orderHeader.model");
const customer_model_1 = require("../models/mmsql/customer.model");
const salesrep_model_1 = require("../models/mmsql/salesrep.model");
const sequelize_1 = require("sequelize");
const helper_1 = require("../utils/helper");
const product_model_1 = require("../models/postgres/product.model");
const helper_2 = require("../utils/helper");
const salesCategory_model_1 = __importDefault(require("../models/mmsql/salesCategory.model"));
const inventoryUpc_model_1 = require("../models/mmsql/inventoryUpc.model");
const priceClass_model_1 = require("../models/mmsql/priceClass.model");
const inventorySpecail_model_1 = __importDefault(require("../models/mmsql/inventorySpecail.model"));
const setting_model_1 = __importDefault(require("../models/postgres/setting.model"));
class DashboardService {
    async getPopularItems(userId) {
        const homeSetting = await homeSetting_model_1.default.findOne();
        const currentYear = new Date().getFullYear();
        const startOfYear = new Date(currentYear, 0, 1); // January 1st of current year
        const endOfYear = new Date(currentYear, 11, 31, 23, 59, 59); // December 31st of current year
        let mostSaleData = null;
        let customerHistoryData = null;
        let asPerCustomerData = null;
        let wareHouseSetting = await setting_model_1.default.findOne({});
        wareHouseSetting = wareHouseSetting?.dataValues || null;
        if (homeSetting?.showMostSale) {
            // Get most sold inventory items in the current year
            const allMostSaleData = await orderDetail_model_1.OrderDetail.findAll({
                attributes: [
                    'Item_Number',
                    [sequelize_1.Sequelize.fn('SUM', sequelize_1.Sequelize.col('Quantity_Ordered')), 'totalQuantitySold'],
                    [sequelize_1.Sequelize.fn('COUNT', sequelize_1.Sequelize.col('OrderDetail.Order_Number')), 'totalOrders']
                ],
                include: [
                    {
                        model: orderHeader_model_1.OrderHeader,
                        as: 'orderHeader',
                        attributes: [],
                        where: {
                            Order_Date: {
                                [sequelize_1.Op.between]: [startOfYear, endOfYear]
                            }
                        },
                        required: true
                    }
                ],
                where: {
                    Quantity_Shipped: {
                        [sequelize_1.Op.gt]: 0 // Only include items that were actually shipped
                    }
                },
                group: ['OrderDetail.Item_Number'],
                order: [[sequelize_1.Sequelize.fn('SUM', sequelize_1.Sequelize.col('Quantity_Ordered')), 'DESC']],
                raw: true
            });
            // Get the top 10 item numbers
            const topItemNumbers = allMostSaleData.slice(0, 10).map((item) => item.Item_Number);
            if (topItemNumbers.length > 0) {
                // Fetch complete inventory data for top items
                const productList = await inventory_model_1.Inventory.findAll({
                    attributes: [
                        'Pack',
                        'Description',
                        'Item_Number',
                        'CaseCount',
                        'UOM',
                        'Price1',
                        'Price2',
                        'BaseCost',
                        'Invoice_Cost',
                        'AvgCost',
                        'NetCost',
                        'eCommerce',
                        'I_Inactive',
                        'Date_Created',
                        'OTP_Number',
                        'UnitOunces'
                    ],
                    where: {
                        Item_Number: { [sequelize_1.Op.in]: topItemNumbers }
                    },
                    include: [
                        {
                            model: salesCategory_model_1.default,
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
                            model: inventoryUpc_model_1.InventoryUPC,
                            as: 'UPCList',
                            attributes: ['UPC_Number'],
                            where: {
                                Status: 0
                            },
                            required: false
                        }
                    ],
                    order: [['Date_Created', 'DESC']]
                });
                const finalProductList = await Promise.all(productList.map(async (e) => {
                    const productImage = await product_model_1.ProductImage.findOne({
                        where: {
                            product_number: e.Item_Number.toString(),
                            isAllow: true
                        }
                    });
                    let taxRate = await (0, helper_1.getTaxRate)(e.OTP_Number);
                    let price = await (0, helper_2.getDiscount)(e.Item_Number, userId) || await (0, helper_1.getFirstValidPrice)(e);
                    const inventoryOnHand = await (0, helper_1.getInventoryOnHand)(e.Item_Number);
                    let allowToOrder = true;
                    let allowToOrderSalesRep = true;
                    if (!wareHouseSetting?.retailer?.allowOrderInventoryUnAvaible && inventoryOnHand <= 0) {
                        allowToOrder = false;
                    }
                    if (!wareHouseSetting?.salesRep?.allowOrderInventoryUnAvaible && inventoryOnHand <= 0) {
                        allowToOrderSalesRep = false;
                    }
                    const productLimit = await (0, helper_1.getProductLimit)(e.Item_Number);
                    return {
                        Pack: e.Pack,
                        Description: e.Description,
                        Item_Number: e.Item_Number,
                        CaseCount: e.CaseCount,
                        UOM: e.UOM,
                        Price1: e.Price1,
                        Price2: e.Price2,
                        Tax_Rate: taxRate,
                        OTP_Number: e.OTP_Number,
                        price: price,
                        priceWithTax: price + taxRate,
                        UnitOunces: e.UnitOunces,
                        BaseCost: e.BaseCost,
                        Invoice_Cost: e.Invoice_Cost,
                        AvgCost: e.AvgCost,
                        NetCost: e.NetCost,
                        hasProductLimit: productLimit ? true : false,
                        productLimit,
                        showTheInventoryStockToSalesRep: wareHouseSetting?.salesRep?.showStock || false,
                        showLowStockToSalesRep: wareHouseSetting?.salesRep?.showStock ? false : inventoryOnHand < wareHouseSetting?.itemGlobal?.InventoryThreshold,
                        showPriceToSalesRep: wareHouseSetting?.salesRep?.showWithOutPrice || false,
                        allowToOrderSalesRep: allowToOrderSalesRep || null,
                        showWithOutPriceToSalesRep: wareHouseSetting?.salesRep?.showWithOutPrice || false,
                        Inventory_OnHand: inventoryOnHand || 0,
                        allowToOrder,
                        showTheInventoryStock: wareHouseSetting?.retailer?.showStock || false,
                        showLowStock: wareHouseSetting?.retailer?.showStock ? false : inventoryOnHand < wareHouseSetting?.itemGlobal?.InventoryThreshold,
                        showWithOutPrice: wareHouseSetting?.retailer?.showWithOutPrice || false,
                        UPCList: e.UPCList,
                        imageId: productImage?.id || null,
                        SalesCategory: e.SalesCategory?.Category_Desc || null,
                        PriceClass: e.PriceClass?.Class_Desc || null,
                        showDistributorImage: productImage?.isAllow ?? false,
                        distributorImage: productImage?.img_url || null,
                        masterImage: `${process.env.AZUREIMAGESERVER}${e.UPCList?.[0]?.UPC_Number}.jpg`,
                    };
                }));
                mostSaleData = {
                    totalCount: finalProductList.length,
                    finalProductList
                };
            }
        }
        if (homeSetting?.showAsPerCustomer) {
            // Get current customer's city
            const currentCustomer = await customer_model_1.Customer.findByPk(userId);
            console.log(currentCustomer, 'currentCustomer');
            if (currentCustomer?.C_City) {
                // Find other customers in the same city (excluding current customer)
                const sameCityCustomers = await customer_model_1.Customer.findAll({
                    where: {
                        C_City: 'GREENVILLE',
                        C_Number: {
                            [sequelize_1.Op.ne]: userId // Exclude current customer
                        },
                        C_Inactive: false // Only active customers
                    },
                    attributes: ['C_Number'],
                    raw: true
                });
                if (sameCityCustomers.length > 0) {
                    const customerIds = sameCityCustomers.map(customer => customer.C_Number);
                    // Get products that other customers in the same city buy
                    const allAsPerCustomerData = await orderDetail_model_1.OrderDetail.findAll({
                        attributes: [
                            'Item_Number',
                            [sequelize_1.Sequelize.fn('SUM', sequelize_1.Sequelize.col('Quantity_Shipped')), 'totalQuantitySold'],
                            [sequelize_1.Sequelize.fn('COUNT', sequelize_1.Sequelize.fn('DISTINCT', sequelize_1.Sequelize.col('orderHeader.C_Number'))), 'uniqueCustomers'],
                            [sequelize_1.Sequelize.fn('COUNT', sequelize_1.Sequelize.col('OrderDetail.Order_Number')), 'totalOrders']
                        ],
                        include: [
                            {
                                model: orderHeader_model_1.OrderHeader,
                                as: 'orderHeader',
                                attributes: [],
                                where: {
                                    C_Number: {
                                        [sequelize_1.Op.in]: customerIds
                                    },
                                    Order_Date: {
                                        [sequelize_1.Op.between]: [startOfYear, endOfYear]
                                    }
                                },
                                required: true
                            }
                        ],
                        where: {
                            Quantity_Shipped: {
                                [sequelize_1.Op.gt]: 0 // Only include items that were actually shipped
                            }
                        },
                        group: ['OrderDetail.Item_Number'],
                        order: [[sequelize_1.Sequelize.fn('SUM', sequelize_1.Sequelize.col('Quantity_Shipped')), 'DESC']],
                        raw: true
                    });
                    // Get the top 10 item numbers
                    const topItemNumbers = allAsPerCustomerData.slice(0, 10).map((item) => item.Item_Number);
                    if (topItemNumbers.length > 0) {
                        // Fetch complete inventory data for top items
                        const productList = await inventory_model_1.Inventory.findAll({
                            attributes: [
                                'Pack',
                                'Description',
                                'Item_Number',
                                'CaseCount',
                                'UOM',
                                'Price1',
                                'Price2',
                                'BaseCost',
                                'Invoice_Cost',
                                'AvgCost',
                                'NetCost',
                                'eCommerce',
                                'I_Inactive',
                                'Date_Created',
                                'OTP_Number',
                                'UnitOunces'
                            ],
                            where: {
                                Item_Number: { [sequelize_1.Op.in]: topItemNumbers }
                            },
                            include: [
                                {
                                    model: salesCategory_model_1.default,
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
                                    model: inventoryUpc_model_1.InventoryUPC,
                                    as: 'UPCList',
                                    attributes: ['UPC_Number'],
                                    where: {
                                        Status: 0
                                    },
                                    required: false
                                }
                            ],
                            order: [['Date_Created', 'DESC']]
                        });
                        const finalProductList = await Promise.all(productList.map(async (e) => {
                            const productImage = await product_model_1.ProductImage.findOne({
                                where: {
                                    product_number: e.Item_Number.toString(),
                                    isAllow: true
                                }
                            });
                            let taxRate = await (0, helper_1.getTaxRate)(e.OTP_Number);
                            let price = await (0, helper_2.getDiscount)(Number(e.Item_Number), Number(currentCustomer.C_Number));
                            if (!price) {
                                price = await (0, helper_1.getFirstValidPrice)(e);
                            }
                            const inventoryOnHand = await (0, helper_1.getInventoryOnHand)(e.Item_Number);
                            let allowToOrderSalesRep = true;
                            let allowToOrder = true;
                            let wareHouseSetting = await setting_model_1.default.findOne({});
                            wareHouseSetting = wareHouseSetting?.dataValues || null;
                            if (wareHouseSetting?.salesRep?.allowOrderInventoryUnAvaible) {
                                allowToOrderSalesRep = true;
                            }
                            else if (!wareHouseSetting?.salesRep?.allowOrderInventoryUnAvaible && inventoryOnHand <= 0) {
                                allowToOrderSalesRep = false;
                            }
                            if (wareHouseSetting?.retailer?.allowOrderInventoryUnAvaible) {
                                allowToOrder = true;
                            }
                            else if (!wareHouseSetting?.retailer?.allowOrderInventoryUnAvaible && inventoryOnHand <= 0) {
                                allowToOrder = false;
                            }
                            const productLimit = await (0, helper_1.getProductLimit)(e.Item_Number);
                            return {
                                Pack: e.Pack,
                                Description: e.Description,
                                Item_Number: e.Item_Number,
                                CaseCount: e.CaseCount,
                                UOM: e.UOM,
                                Tax_Rate: taxRate,
                                OTP_Number: e.OTP_Number,
                                price: price,
                                priceWithTax: price + taxRate,
                                Price1: e.Price1,
                                Price2: e.Price2,
                                UnitOunces: e.UnitOunces,
                                BaseCost: e.BaseCost,
                                Invoice_Cost: e.Invoice_Cost,
                                AvgCost: e.AvgCost,
                                NetCost: e.NetCost,
                                hasProductLimit: productLimit ? true : false,
                                productLimit,
                                showTheInventoryStockToSalesRep: wareHouseSetting?.salesRep?.showStock || false,
                                showLowStockToSalesRep: wareHouseSetting?.salesRep?.showStock ? false : inventoryOnHand < wareHouseSetting?.itemGlobal?.InventoryThreshold,
                                showPriceToSalesRep: wareHouseSetting?.salesRep?.showWithOutPrice || false,
                                allowToOrderSalesRep: allowToOrderSalesRep || null,
                                showWithOutPriceToSalesRep: wareHouseSetting?.salesRep?.showWithOutPrice || false,
                                Inventory_OnHand: inventoryOnHand || 0,
                                allowToOrder,
                                showTheInventoryStock: wareHouseSetting?.retailer?.showStock || false,
                                showLowStock: wareHouseSetting?.retailer?.showStock ? false : inventoryOnHand < wareHouseSetting?.itemGlobal?.InventoryThreshold,
                                showWithOutPrice: wareHouseSetting?.retailer?.showWithOutPrice || false,
                                UPCList: e.UPCList,
                                imageId: productImage?.id || null,
                                SalesCategory: e.SalesCategory?.Category_Desc || null,
                                PriceClass: e.PriceClass?.Class_Desc || null,
                                showDistributorImage: productImage?.isAllow ?? false,
                                distributorImage: productImage?.img_url || null,
                                masterImage: `${process.env.AZUREIMAGESERVER}${e.UPCList?.[0]?.UPC_Number}.jpg`,
                            };
                        }));
                        asPerCustomerData = {
                            totalCount: finalProductList.length,
                            finalProductList
                        };
                    }
                }
            }
        }
        if (homeSetting?.showCustomerHistory) {
            // Get customer's most bought products for the current year
            const customerOrderHistory = await orderDetail_model_1.OrderDetail.findAll({
                attributes: [
                    'Item_Number',
                    [sequelize_1.Sequelize.fn('SUM', sequelize_1.Sequelize.col('Quantity_Shipped')), 'totalQuantityBought'],
                    [sequelize_1.Sequelize.fn('COUNT', sequelize_1.Sequelize.col('OrderDetail.Order_Number')), 'totalOrders']
                ],
                include: [
                    {
                        model: orderHeader_model_1.OrderHeader,
                        as: 'orderHeader',
                        attributes: [],
                        where: {
                            C_Number: userId,
                            Order_Date: {
                                [sequelize_1.Op.between]: [startOfYear, endOfYear]
                            }
                        },
                        required: true
                    }
                ],
                where: {
                    Quantity_Shipped: {
                        [sequelize_1.Op.gt]: 0 // Only include items that were actually shipped
                    }
                },
                group: ['OrderDetail.Item_Number'],
                order: [[sequelize_1.Sequelize.fn('SUM', sequelize_1.Sequelize.col('Quantity_Shipped')), 'DESC']],
                raw: true
            });
            // Get the top 10 item numbers manually since we can't use LIMIT with GROUP BY in this case
            const top10CustomerOrderHistory = customerOrderHistory.slice(0, 10);
            // Get the top 10 item numbers
            const topItemNumbers = top10CustomerOrderHistory.map((item) => item.Item_Number);
            if (topItemNumbers.length > 0) {
                // Fetch complete inventory data for top items
                const productList = await inventory_model_1.Inventory.findAll({
                    attributes: [
                        'Pack',
                        'Description',
                        'Item_Number',
                        'CaseCount',
                        'UOM',
                        'Price1',
                        'Price2',
                        'BaseCost',
                        'Invoice_Cost',
                        'AvgCost',
                        'NetCost',
                        'eCommerce',
                        'I_Inactive',
                        'Date_Created',
                        'OTP_Number',
                        'UnitOunces'
                    ],
                    where: {
                        Item_Number: { [sequelize_1.Op.in]: topItemNumbers }
                    },
                    include: [
                        {
                            model: salesCategory_model_1.default,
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
                            model: inventoryUpc_model_1.InventoryUPC,
                            as: 'UPCList',
                            attributes: ['UPC_Number'],
                            where: {
                                Status: 0
                            },
                            required: false
                        }
                    ],
                    order: [['Date_Created', 'DESC']]
                });
                const finalProductList = await Promise.all(productList.map(async (e) => {
                    const productImage = await product_model_1.ProductImage.findOne({
                        where: {
                            product_number: e.Item_Number.toString(),
                            isAllow: true
                        }
                    });
                    let taxRate = await (0, helper_1.getTaxRate)(e.OTP_Number);
                    let price = await (0, helper_1.getFirstValidPrice)(e);
                    const productLimit = await (0, helper_1.getProductLimit)(e.Item_Number);
                    const inventoryOnHand = await (0, helper_1.getInventoryOnHand)(e.Item_Number);
                    let allowToOrder = true;
                    let allowToOrderSalesRep = true;
                    if (!inventoryOnHand && !wareHouseSetting?.allowOrderWithoutStockRetailer) {
                        allowToOrder = false;
                    }
                    if (!inventoryOnHand && wareHouseSetting?.allowOrderWithoutStockRetailer) {
                        allowToOrder = true;
                    }
                    if (!inventoryOnHand && !wareHouseSetting?.allowOrderWithoutStockSalesRep) {
                        allowToOrderSalesRep = false;
                    }
                    if (!inventoryOnHand && wareHouseSetting?.allowOrderWithoutStockSalesRep) {
                        allowToOrderSalesRep = true;
                    }
                    // Find the corresponding order history data for this item
                    const orderHistoryItem = top10CustomerOrderHistory.find((item) => item.Item_Number === e.Item_Number);
                    return {
                        Pack: e.Pack,
                        Description: e.Description,
                        Item_Number: e.Item_Number,
                        CaseCount: e.CaseCount,
                        UOM: e.UOM,
                        Price1: e.Price1,
                        Price2: e.Price2,
                        Tax_Rate: taxRate,
                        OTP_Number: e.OTP_Number,
                        UnitOunces: e.UnitOunces,
                        price: price,
                        hasProductLimit: productLimit ? true : false,
                        productLimit,
                        showTheInventoryStockToSalesRep: wareHouseSetting?.salesRep?.showStock || false,
                        showLowStockToSalesRep: wareHouseSetting?.salesRep?.showStock ? false : inventoryOnHand < wareHouseSetting?.itemGlobal?.InventoryThreshold,
                        showPriceToSalesRep: wareHouseSetting?.salesRep?.showWithOutPrice || false,
                        allowToOrderSalesRep: allowToOrderSalesRep || null,
                        showWithOutPriceToSalesRep: wareHouseSetting?.salesRep?.showWithOutPrice || false,
                        Inventory_OnHand: inventoryOnHand || 0,
                        allowToOrder,
                        showTheInventoryStock: wareHouseSetting?.retailer?.showStock || false,
                        showLowStock: wareHouseSetting?.retailer?.showStock ? false : inventoryOnHand < wareHouseSetting?.itemGlobal?.InventoryThreshold,
                        showWithOutPrice: wareHouseSetting?.retailer?.showWithOutPrice || false,
                        priceWithTax: price + taxRate,
                        BaseCost: e.BaseCost,
                        Invoice_Cost: e.Invoice_Cost,
                        AvgCost: e.AvgCost,
                        NetCost: e.NetCost,
                        UPCList: e.UPCList,
                        imageId: productImage?.id || null,
                        SalesCategory: e.SalesCategory?.Category_Desc || null,
                        PriceClass: e.PriceClass?.Class_Desc || null,
                        showDistributorImage: productImage?.isAllow ?? false,
                        distributorImage: productImage?.img_url || null,
                        masterImage: `${process.env.AZUREIMAGESERVER}${e.UPCList?.[0]?.UPC_Number}.jpg`,
                        // Customer history specific data
                        totalQuantityBought: orderHistoryItem?.totalQuantityBought || 0,
                        totalOrders: orderHistoryItem?.totalOrders || 0
                    };
                }));
                customerHistoryData = {
                    totalCount: finalProductList.length,
                    finalProductList
                };
            }
            else {
                customerHistoryData = {
                    totalCount: 0,
                    finalProductList: []
                };
            }
        }
        let response;
        if (mostSaleData !== null) {
            response = mostSaleData;
        }
        if (customerHistoryData !== null) {
            response = customerHistoryData;
        }
        if (asPerCustomerData !== null) {
            response = asPerCustomerData;
        }
        return response;
    }
    async getPromotedItems(query) {
        const { customerNumber } = query;
        const homeSetting = await homeSetting_model_1.default.findOne({});
        const promotedItems = homeSetting?.promotedItems || [];
        if (!promotedItems || promotedItems.length === 0) {
            return {
                totalCount: 0,
                promotedItemsList: []
            };
        }
        const { count: totalCount, rows: productList } = await inventory_model_1.Inventory.findAndCountAll({
            where: {
                Item_Number: { [sequelize_1.Op.in]: promotedItems }
            },
            include: [
                {
                    model: salesCategory_model_1.default,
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
                    model: inventoryUpc_model_1.InventoryUPC,
                    as: 'UPCList',
                    attributes: ['UPC_Number'],
                    where: {
                        Status: 0
                    },
                    required: false
                }
            ]
        });
        const finalPromotedItemsList = await Promise.all(productList.map(async (item) => {
            const productImage = await product_model_1.ProductImage.findOne({
                where: {
                    product_number: item.Item_Number.toString(),
                    isAllow: true
                },
            });
            let taxRate = await (0, helper_1.getTaxRate)(item.OTP_Number);
            let price = await (0, helper_1.getFirstValidPrice)(item);
            if (customerNumber) {
                price = await (0, helper_2.getDiscount)(item.Item_Number, customerNumber) || price;
            }
            let wareHouseSetting = await setting_model_1.default.findOne({});
            wareHouseSetting = wareHouseSetting?.dataValues || null;
            const productLimit = await (0, helper_1.getProductLimit)(item.Item_Number);
            const inventoryOnHand = await (0, helper_1.getInventoryOnHand)(item.Item_Number);
            let allowToOrder = true;
            let allowToOrderSalesRep = true;
            if (!inventoryOnHand && !wareHouseSetting?.allowOrderWithoutStockRetailer) {
                allowToOrder = false;
            }
            if (!inventoryOnHand && wareHouseSetting?.allowOrderWithoutStockRetailer) {
                allowToOrder = true;
            }
            if (!inventoryOnHand && !wareHouseSetting?.allowOrderWithoutStockSalesRep) {
                allowToOrderSalesRep = false;
            }
            if (!inventoryOnHand && wareHouseSetting?.allowOrderWithoutStockSalesRep) {
                allowToOrderSalesRep = true;
            }
            return {
                Pack: item.Pack,
                Description: item.Description,
                Item_Number: item.Item_Number,
                CaseCount: item.CaseCount,
                UOM: item.UOM,
                Price1: item.Price1,
                Price2: item.Price2,
                Tax_Rate: taxRate,
                OTP_Number: item.OTP_Number,
                price: price,
                hasProductLimit: productLimit ? true : false,
                productLimit,
                showTheInventoryStockToSalesRep: wareHouseSetting?.salesRep?.showStock || false,
                showLowStockToSalesRep: wareHouseSetting?.salesRep?.showStock ? false : inventoryOnHand < wareHouseSetting?.itemGlobal?.InventoryThreshold,
                showPriceToSalesRep: wareHouseSetting?.salesRep?.showWithOutPrice || false,
                allowToOrderSalesRep: allowToOrderSalesRep || null,
                showWithOutPriceToSalesRep: wareHouseSetting?.salesRep?.showWithOutPrice || false,
                Inventory_OnHand: inventoryOnHand || 0,
                allowToOrder,
                showTheInventoryStock: wareHouseSetting?.retailer?.showStock || false,
                showLowStock: wareHouseSetting?.retailer?.showStock ? false : inventoryOnHand < wareHouseSetting?.itemGlobal?.InventoryThreshold,
                showWithOutPrice: wareHouseSetting?.retailer?.showWithOutPrice || false,
                priceWithTax: price + taxRate,
                BaseCost: item.BaseCost,
                Invoice_Cost: item.Invoice_Cost,
                AvgCost: item.AvgCost,
                NetCost: item.NetCost,
                UPCList: item.UPCList || [],
                imageId: productImage?.id || null,
                SalesCategory: item.SalesCategory?.Category_Desc || null,
                PriceClass: item.PriceClass?.Class_Desc || null,
                showDistributorImage: productImage?.isAllow ?? false,
                distributorImage: productImage?.img_url || null,
                masterImage: `${process.env.AZUREIMAGESERVER}${item.UPCList?.[0]?.UPC_Number || ''}.jpg`,
                // Promoted item specific fields
                isPromoted: true,
                promotedPosition: promotedItems.indexOf(item.Item_Number) + 1,
                promotedMessage: homeSetting?.promotedMessage || 'Featured Product',
            };
        }));
        return {
            totalCount,
            promotedItemsList: finalPromotedItemsList
        };
    }
    async getNewItem(query, customerId) {
        let { page = 1, limit = 30, search, role, customerNumber } = query;
        console.log(customerId, 'customerId', role, 'role');
        page = Number(page);
        limit = Number(limit);
        let whereClause = {
            I_Inactive: false,
        };
        if (search) {
            const searchValue = `%${search}%`;
            whereClause[sequelize_1.Op.or] = [
                { Item_Number: { [sequelize_1.Op.like]: searchValue } },
                { Description: { [sequelize_1.Op.like]: searchValue } },
                { ALT_Description2: { [sequelize_1.Op.like]: searchValue } },
            ];
        }
        const { count: totalCount, rows: productList } = await inventory_model_1.Inventory.findAndCountAll({
            attributes: [
                'Pack',
                'Description',
                'Item_Number',
                'CaseCount',
                'UOM',
                'Price1',
                'Price2',
                'BaseCost',
                'Invoice_Cost',
                'AvgCost',
                'NetCost',
                'eCommerce',
                'I_Inactive',
                'Date_Created',
                'OTP_Number',
                'UnitOunces'
            ],
            where: whereClause,
            include: [
                {
                    model: salesCategory_model_1.default,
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
                    model: inventoryUpc_model_1.InventoryUPC,
                    as: 'UPCList',
                    attributes: ['UPC_Number'],
                    where: {
                        Status: 0,
                        ...(search && {
                            UPC_Number: { [sequelize_1.Op.like]: `%${search}%` },
                        }),
                    },
                    required: false
                }
            ],
            order: [['Date_Created', 'DESC']],
            limit,
            offset: (page - 1) * limit,
        });
        const finalProductList = await Promise.all(productList.map(async (e) => {
            const productImage = await product_model_1.ProductImage.findOne({
                where: {
                    product_number: e.Item_Number.toString(),
                    isAllow: true
                },
            });
            let taxRate = await (0, helper_1.getTaxRate)(e.OTP_Number);
            let price = await (0, helper_1.getFirstValidPrice)(e);
            if (role === 'retailer') {
                price = await (0, helper_2.getDiscount)(e.Item_Number, customerId) || price;
            }
            else if (role === 'sales' && customerNumber) {
                price = await (0, helper_2.getDiscount)(e.Item_Number, customerNumber) || price;
            }
            const productLimit = await (0, helper_1.getProductLimit)(e.Item_Number);
            const inventoryOnHand = await (0, helper_1.getInventoryOnHand)(e.Item_Number);
            let allowToOrderSalesRep = true;
            let allowToOrder = true;
            let wareHouseSetting = await setting_model_1.default.findOne({});
            wareHouseSetting = wareHouseSetting?.dataValues || null;
            if (wareHouseSetting?.salesRep?.allowOrderInventoryUnAvaible) {
                allowToOrderSalesRep = true;
            }
            else if (!wareHouseSetting?.salesRep?.allowOrderInventoryUnAvaible && inventoryOnHand <= 0) {
                allowToOrderSalesRep = false;
            }
            if (wareHouseSetting?.retailer?.allowOrderInventoryUnAvaible) {
                allowToOrder = true;
            }
            else if (!wareHouseSetting?.retailer?.allowOrderInventoryUnAvaible && inventoryOnHand <= 0) {
                allowToOrder = false;
            }
            return {
                Pack: e.Pack,
                Description: e.Description,
                Item_Number: e.Item_Number,
                CaseCount: e.CaseCount,
                UOM: e.UOM,
                Price1: e.Price1,
                price: price,
                Tax_Rate: taxRate,
                priceWithTax: price + taxRate,
                BaseCost: e.BaseCost,
                Invoice_Cost: e.Invoice_Cost,
                AvgCost: e.AvgCost,
                NetCost: e.NetCost,
                UPCList: e.UPCList,
                hasProductLimit: productLimit ? true : false,
                productLimit,
                showTheInventoryStockToSalesRep: wareHouseSetting?.salesRep?.showStock || false,
                showLowStockToSalesRep: wareHouseSetting?.salesRep?.showStock ? false : inventoryOnHand < wareHouseSetting?.itemGlobal?.InventoryThreshold,
                showPriceToSalesRep: wareHouseSetting?.salesRep?.showWithOutPrice || false,
                allowToOrderSalesRep: allowToOrderSalesRep || null,
                showWithOutPriceToSalesRep: wareHouseSetting?.salesRep?.showWithOutPrice || false,
                Inventory_OnHand: inventoryOnHand || 0,
                allowToOrder,
                showTheInventoryStock: wareHouseSetting?.retailer?.showStock || false,
                showLowStock: wareHouseSetting?.retailer?.showStock ? false : inventoryOnHand < wareHouseSetting?.itemGlobal?.InventoryThreshold,
                showWithOutPrice: wareHouseSetting?.retailer?.showWithOutPrice || false,
                SalesCategory: e.SalesCategory?.Category_Desc || null,
                PriceClass: e.PriceClass?.Class_Desc || null,
                showDistributorImage: productImage?.isAllow ?? false,
                distributorImage: productImage?.img_url || null,
                masterImage: `${process.env.AZUREIMAGESERVER}${e.UPCList?.[0]?.UPC_Number}.jpg`,
            };
        }));
        return {
            totalCount: limit,
            finalProductList,
        };
    }
    async getDistributorDashboard(query) {
        const { fromDate, toDate } = query;
        // Parse dates and create date range - using proper date parsing
        let startDate, endDate;
        if (fromDate) {
            // Parse date string like "2023-12-17" to Date object
            const [year, month, day] = fromDate.split('-').map(Number);
            startDate = new Date(year, month - 1, day, 0, 0, 0, 0); // month is 0-indexed
        }
        else {
            startDate = new Date(new Date().getFullYear(), 0, 1); // January 1st of current year
        }
        if (toDate) {
            // Parse date string like "2024-12-17" to Date object
            const [year, month, day] = toDate.split('-').map(Number);
            endDate = new Date(year, month - 1, day, 23, 59, 59, 999); // month is 0-indexed
        }
        else {
            endDate = new Date();
        }
        console.log('Date range:', { startDate, endDate, fromDate, toDate });
        // Date filter condition
        const dateFilter = {
            Order_Date: {
                [sequelize_1.Op.between]: [startDate, endDate]
            }
        };
        // 1. Order Platform Breakdown
        const orderPlatformData = await orderHeader_model_1.OrderHeader.findAll({
            attributes: [
                'Order_Source',
                [sequelize_1.Sequelize.fn('COUNT', sequelize_1.Sequelize.col('Order_Number')), 'orderCount']
            ],
            where: {
                ...dateFilter,
                Order_Deleted: false
            },
            group: ['Order_Source'],
            raw: true
        });
        // Format order platform data
        const orderPlatform = {
            Mobile: 0,
            Web: 0,
            ERP: 0
        };
        orderPlatformData.forEach((item) => {
            console.log('Processing item:', item);
            if (item.Order_Source === 12) {
                orderPlatform.Mobile = parseInt(item.orderCount);
            }
            else if (item.Order_Source === 13) {
                orderPlatform.Web = parseInt(item.orderCount);
            }
            else {
                orderPlatform.ERP += parseInt(item.orderCount);
            }
        });
        // 2. High Demand Products (most ordered items) - Using a simpler approach
        const highDemandProducts = await orderDetail_model_1.OrderDetail.findAll({
            attributes: [
                'Item_Number',
                [sequelize_1.Sequelize.fn('SUM', sequelize_1.Sequelize.col('Quantity_Ordered')), 'totalQuantityOrdered'],
                [sequelize_1.Sequelize.fn('COUNT', sequelize_1.Sequelize.col('OrderDetail.Order_Number')), 'orderCount']
            ],
            include: [
                {
                    model: orderHeader_model_1.OrderHeader,
                    as: 'orderHeader',
                    attributes: [],
                    where: {
                        ...dateFilter,
                        Order_Deleted: false
                    },
                    required: true
                }
            ],
            group: ['Item_Number'],
            order: [[sequelize_1.Sequelize.fn('SUM', sequelize_1.Sequelize.col('Quantity_Ordered')), 'DESC']],
            raw: true
        });
        // Get inventory details for the top 10 items
        const top10ItemNumbers = highDemandProducts.slice(0, 10).map((item) => item.Item_Number);
        const inventoryDetails = await inventory_model_1.Inventory.findAll({
            where: {
                Item_Number: { [sequelize_1.Op.in]: top10ItemNumbers }
            },
            attributes: [
                'Item_Number',
                'Description',
                'Pack',
                'CaseCount',
                'UOM'
            ],
            raw: true
        });
        // Combine the data
        const top10HighDemandProducts = highDemandProducts.slice(0, 10).map((item) => {
            const inventory = inventoryDetails.find((inv) => inv.Item_Number === item.Item_Number);
            return {
                ...item,
                inventory: inventory || {
                    Item_Number: item.Item_Number,
                    Description: 'Unknown',
                    Pack: 0,
                    CaseCount: 0,
                    UOM: ''
                }
            };
        });
        // 3. Sales Person Performance
        const salesPersonData = await orderDetail_model_1.OrderDetail.findAll({
            attributes: [
                'orderHeader.S_Number',
                [sequelize_1.Sequelize.fn('SUM', sequelize_1.Sequelize.col('Price')), 'totalSales'],
                [sequelize_1.Sequelize.fn('COUNT', sequelize_1.Sequelize.fn('DISTINCT', sequelize_1.Sequelize.col('orderHeader.Order_Number'))), 'orderCount'],
                [sequelize_1.Sequelize.fn('SUM', sequelize_1.Sequelize.col('Quantity_Ordered')), 'totalQuantity']
            ],
            include: [
                {
                    model: orderHeader_model_1.OrderHeader,
                    as: 'orderHeader',
                    attributes: ['S_Number'],
                    where: {
                        ...dateFilter,
                        Order_Deleted: false
                    },
                    required: true
                }
            ],
            group: ['orderHeader.S_Number'],
            order: [[sequelize_1.Sequelize.fn('SUM', sequelize_1.Sequelize.col('Price')), 'DESC']],
            raw: true
        });
        // Get sales rep details for each sales person
        const salesPersonWithDetails = await Promise.all(salesPersonData.map(async (salesPerson) => {
            const salesRep = await salesrep_model_1.SalesRep.findByPk(salesPerson['orderHeader.S_Number'], {
                attributes: ['S_Number', 'S_Desc']
            });
            return {
                salesRepNumber: salesPerson['orderHeader.S_Number'],
                salesRepName: salesRep?.S_Desc || 'Unknown',
                totalSales: Number(salesPerson.totalSales || 0),
                orderCount: parseInt(salesPerson.orderCount || 0),
                totalQuantity: Number(salesPerson.totalQuantity || 0)
            };
        }));
        // Summary statistics
        const totalActiveCustomer = await customer_model_1.Customer.count({ where: { C_Inactive: false } });
        const totalCustomer = await customer_model_1.Customer.count();
        const totalInactiveCustomer = await customer_model_1.Customer.count({ where: { C_Inactive: true } });
        const totalOrder = await orderHeader_model_1.OrderHeader.count({
            where: {
                ...dateFilter,
                Order_Deleted: false
            }
        });
        return {
            summary: {
                totalActiveCustomer,
                totalCustomer,
                totalInactiveCustomer,
                totalOrder
            },
            orderPlatform,
            highDemandProducts: top10HighDemandProducts,
            salesPersonPerformance: salesPersonWithDetails,
            dateRange: {
                fromDate: startDate.toISOString().split('T')[0],
                toDate: endDate.toISOString().split('T')[0]
            }
        };
    }
    async getDiscountedItems(query, customerId) {
        let { search, masterSearch, role, customerNumber } = query;
        let wareHouseSetting = await setting_model_1.default.findOne({});
        wareHouseSetting = wareHouseSetting?.dataValues || null;
        // Get current date
        const currentDate = new Date();
        const whereClause = {
            [sequelize_1.Op.and]: [
                {
                    [sequelize_1.Op.or]: [
                        {
                            // Promo is active and within date range
                            Promo_Active: true,
                            Start_Date: { [sequelize_1.Op.lte]: currentDate },
                            End_Date: { [sequelize_1.Op.gte]: currentDate },
                        },
                        {
                            // OR promo is perpetual
                            Perpetual: true
                        }
                    ]
                }
            ]
        };
        // Add search functionality if needed
        if (search) {
            whereClause[sequelize_1.Op.or] = [
                { Item_Number: { [sequelize_1.Op.like]: `%${search}%` } },
                { Special_Message: { [sequelize_1.Op.like]: `%${search}%` } }
            ];
        }
        if (masterSearch && typeof masterSearch === 'string') {
            const masterArray = masterSearch.split(',').map(i => i.trim());
            whereClause.Item_Number = { [sequelize_1.Op.in]: masterArray };
        }
        // First get the specials with basic inventory info
        const { count: totalCount, rows: specialsList } = await inventorySpecail_model_1.default.findAndCountAll({
            where: whereClause,
            include: [
                {
                    model: inventory_model_1.Inventory,
                    as: 'inventory',
                    attributes: [
                        'Item_Number',
                        'Description',
                        'ALT_Description2',
                        'Pack',
                        'CaseCount',
                        'UOM',
                        'Price1',
                        'Price2',
                        'BaseCost',
                        'Invoice_Cost',
                        'AvgCost',
                        'NetCost',
                        'eCommerce',
                        'I_Inactive',
                        'Date_Created',
                        'Sales_Category',
                        'Price_Class',
                        'OTP_Number',
                        'UnitOunces'
                    ],
                    required: true
                }
            ],
            order: [['Start_Date', 'DESC']],
        });
        // Get the item numbers to fetch additional data
        const itemNumbers = specialsList.map((special) => special.Item_Number);
        // Get additional data separately
        const [salesCategories, priceClasses, upcList] = await Promise.all([
            salesCategory_model_1.default.findAll({
                where: {
                    Sales_Category: { [sequelize_1.Op.in]: specialsList.map((s) => s.inventory.Sales_Category).filter(Boolean) }
                },
                attributes: ['Sales_Category', 'Category_Desc'],
                raw: true
            }),
            priceClass_model_1.PriceClass.findAll({
                where: {
                    Price_Class: { [sequelize_1.Op.in]: specialsList.map((s) => s.inventory.Price_Class).filter(Boolean) }
                },
                attributes: ['Price_Class', 'Class_Desc'],
                raw: true
            }),
            inventoryUpc_model_1.InventoryUPC.findAll({
                where: {
                    Item_Number: { [sequelize_1.Op.in]: itemNumbers },
                    Status: 0
                },
                attributes: ['Item_Number', 'UPC_Number'],
                raw: true
            })
        ]);
        // Create lookup maps
        const salesCategoryMap = new Map(salesCategories.map((sc) => [sc.Sales_Category, sc.Category_Desc]));
        const priceClassMap = new Map(priceClasses.map((pc) => [pc.Price_Class, pc.Class_Desc]));
        const upcMap = new Map();
        upcList.forEach((upc) => {
            if (!upcMap.has(upc.Item_Number)) {
                upcMap.set(upc.Item_Number, []);
            }
            upcMap.get(upc.Item_Number).push(upc.UPC_Number);
        });
        // Process the results to include product images and format the data
        const finalDiscountedList = await Promise.all(specialsList.map(async (special) => {
            const productImage = await product_model_1.ProductImage.findOne({
                where: {
                    product_number: special.inventory.Item_Number.toString(),
                    isAllow: true
                },
            });
            const upcNumbers = upcMap.get(special.Item_Number) || [];
            const salesCategoryDesc = salesCategoryMap.get(special.inventory.Sales_Category) || null;
            const priceClassDesc = priceClassMap.get(special.inventory.Price_Class) || null;
            let taxRate = await (0, helper_1.getTaxRate)(special.inventory.OTP_Number);
            let price = await (0, helper_1.getFirstValidPrice)(special.inventory);
            if (role === 'retailer') {
                price = await (0, helper_2.getDiscount)(special.inventory.Item_Number, customerId) || price;
            }
            else if (role === 'sales' && customerNumber) {
                price = await (0, helper_2.getDiscount)(special.inventory.Item_Number, customerNumber) || price;
            }
            const inventoryOnHand = await (0, helper_1.getInventoryOnHand)(special.inventory.Item_Number);
            let allowToOrderSalesRep = true;
            let allowToOrder = true;
            let wareHouseSetting = await setting_model_1.default.findOne({});
            wareHouseSetting = wareHouseSetting?.dataValues || null;
            if (wareHouseSetting?.salesRep?.allowOrderInventoryUnAvaible) {
                allowToOrderSalesRep = true;
            }
            else if (!wareHouseSetting?.salesRep?.allowOrderInventoryUnAvaible && inventoryOnHand <= 0) {
                allowToOrderSalesRep = false;
            }
            if (wareHouseSetting?.retailer?.allowOrderInventoryUnAvaible) {
                allowToOrder = true;
            }
            else if (!wareHouseSetting?.retailer?.allowOrderInventoryUnAvaible && inventoryOnHand <= 0) {
                allowToOrder = false;
            }
            const productLimit = await (0, helper_1.getProductLimit)(special.inventory.Item_Number);
            return {
                Pack: special.inventory.Pack,
                Description: special.inventory.Description,
                Item_Number: special.inventory.Item_Number,
                CaseCount: special.inventory.CaseCount,
                UOM: special.inventory.UOM,
                Price1: special.inventory.Price1,
                Price2: special.inventory.Price2,
                Tax_Rate: taxRate,
                OTP_Number: special.inventory.OTP_Number,
                price: price,
                hasProductLimit: productLimit ? true : false,
                productLimit,
                showTheInventoryStockToSalesRep: wareHouseSetting?.salesRep?.showStock || false,
                showLowStockToSalesRep: wareHouseSetting?.salesRep?.showStock ? false : inventoryOnHand < wareHouseSetting?.itemGlobal?.InventoryThreshold,
                showPriceToSalesRep: wareHouseSetting?.salesRep?.showWithOutPrice || false,
                allowToOrderSalesRep: allowToOrderSalesRep || null,
                showWithOutPriceToSalesRep: wareHouseSetting?.salesRep?.showWithOutPrice || false,
                Inventory_OnHand: inventoryOnHand || 0,
                allowToOrder,
                showTheInventoryStock: wareHouseSetting?.retailer?.showStock || false,
                showLowStock: wareHouseSetting?.retailer?.showStock ? false : inventoryOnHand < wareHouseSetting?.itemGlobal?.InventoryThreshold,
                showWithOutPrice: wareHouseSetting?.retailer?.showWithOutPrice || false,
                priceWithTax: price + taxRate,
                BaseCost: special.inventory.BaseCost,
                Invoice_Cost: special.inventory.Invoice_Cost,
                AvgCost: special.inventory.AvgCost,
                NetCost: special.inventory.NetCost,
                UPCList: upcNumbers.map((upc) => ({ UPC_Number: upc })),
                imageId: productImage?.id || null,
                SalesCategory: salesCategoryDesc,
                PriceClass: priceClassDesc,
                showDistributorImage: productImage?.isAllow ?? false,
                distributorImage: productImage?.img_url || null,
                masterImage: `${process.env.AZUREIMAGESERVER}${upcNumbers[0] || ''}.jpg`,
                // Special details (additional fields for discounted items)
                Start_Date: special.Start_Date,
                End_Date: special.End_Date,
                Special_Price: special.Price,
                Allowance: special.Allowance,
                AllowanceType: special.AllowanceType,
                Units_Limit: special.Units_Limit,
                Special_Message: special.Special_Message,
                Promo_Number: special.Promo_Number,
                Points: special.Points,
            };
        }));
        return {
            totalCount,
            finalProductList: finalDiscountedList,
        };
    }
}
exports.DashboardService = DashboardService;
