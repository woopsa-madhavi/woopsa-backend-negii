"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RetailerService = void 0;
const customer_model_1 = require("../models/mmsql/customer.model");
const deliveryCharges_model_1 = require("../models/mmsql/deliveryCharges.model");
const inventory_model_1 = require("../models/mmsql/inventory.model");
const inventoryUpc_model_1 = require("../models/mmsql/inventoryUpc.model");
const priceClass_model_1 = require("../models/mmsql/priceClass.model");
const salesCategory_model_1 = __importDefault(require("../models/mmsql/salesCategory.model"));
const salesrep_model_1 = require("../models/mmsql/salesrep.model");
const banner_model_1 = __importDefault(require("../models/postgres/banner.model"));
const product_model_1 = require("../models/postgres/product.model");
const retailerCart_model_1 = __importDefault(require("../models/postgres/retailerCart.model"));
const AppError_1 = require("../utils/AppError");
const helper_1 = require("../utils/helper");
const azureUploader_1 = require("../utils/azureUploader");
const emails_1 = require("../view/emails");
const sendMail_1 = require("../utils/sendMail");
const distributor_model_1 = require("../models/mmsql/distributor.model");
const sequelize_1 = require("sequelize");
const customerRoutes_model_1 = require("../models/mmsql/customerRoutes.model");
const order_1 = require("../utils/order");
const orderHeader_model_1 = require("../models/mmsql/orderHeader.model");
const orderDetail_model_1 = require("../models/mmsql/orderDetail.model");
const optionDefsValue_model_1 = require("../models/mmsql/optionDefsValue.model");
const custReceivables_model_1 = require("../models/mmsql/custReceivables.model");
const arDefinitions_model_1 = require("../models/mmsql/arDefinitions.model");
const arDetails_model_1 = require("../models/mmsql/arDetails.model");
const retailer_model_1 = require("../models/postgres/retailer.model");
const inventoryStatus_model_1 = __importDefault(require("../models/mmsql/inventoryStatus.model"));
const setting_model_1 = __importDefault(require("../models/postgres/setting.model"));
const notification_model_1 = require("../models/postgres/notification.model");
const orderHistory_model_1 = require("../models/postgres/orderHistory.model");
const device_model_1 = require("../models/postgres/device.model");
const orderHeaderExt_model_1 = __importDefault(require("../models/mmsql/orderHeaderExt.model"));
const supportTicket_model_1 = require("../models/postgres/supportTicket.model");
const retailerProductCatalog_model_1 = require("../models/postgres/retailerProductCatalog.model");
const constants_1 = require("../constants");
const links_model_1 = require("../models/postgres/links.model");
const Story_model_1 = require("../models/postgres/Story.model");
const moment_1 = __importDefault(require("moment"));
const storyView_model_1 = require("../models/postgres/storyView.model");
class RetailerService {
    async getProfile(id) {
        const logo = await setting_model_1.default.findOne({ attributes: ["warehouseImage"] });
        const data = await customer_model_1.Customer.findByPk(id, {
            attributes: [
                "C_CoName",
                "C_Number",
                "C_Name",
                "C_Address",
                "C_City",
                "C_Country",
                "C_Zip",
                "C_State",
                "C_Phone",
                "C_Email",
                "C_PhoneMobile",
                "C_SalesTaxNumber",
                "C_CigtLicenseNumber",
                "C_OperationHours1",
                "C_OperationHours2",
                "ExpDate_CigtTax",
                "C_OtherLicenseNumber",
                "ExpDate_OtherTax",
            ],
            include: [
                {
                    model: salesrep_model_1.SalesRep,
                    as: "salesRep",
                    attributes: ["S_Desc"],
                },
            ],
        });
        let finalData = data?.dataValues || null;
        return {
            ...finalData,
            logo: logo?.warehouseImage || null
        };
    }
    // async getInventoryItems(query: PaginationOptions & { search?: string, masterSearch?: string }, user: any) {
    //   let { page = 1, limit = 10, salesCategoryIds, search, priceClassIds, masterSearch } = query;
    //   let wareHouseSetting: any = await Setting.findOne({});
    //   wareHouseSetting = wareHouseSetting?.dataValues || null;
    //   page = Number(page);
    //   limit = Number(limit);
    //   let whereClause: any = {
    //     I_Inactive: false,
    //   };
    //   let searchInUPC = false;
    //   if (masterSearch && typeof masterSearch === 'string') {
    //     const masterArray = masterSearch.split(',').map(i => i.trim());
    //     whereClause.Item_Number = { [Op.in]: masterArray };
    //   } else {
    //     if (Array.isArray(salesCategoryIds) && salesCategoryIds.length > 0) {
    //       whereClause.Sales_Category = salesCategoryIds;
    //     }
    //     if (Array.isArray(priceClassIds) && priceClassIds.length > 0) {
    //       whereClause.Price_Class = priceClassIds;
    //     }
    //     if (search) {
    //       const searchValue = `%${search}%`;
    //       // Check if the search term is numeric and likely a UPC
    //       if (/^\d{8,}$/.test(search)) {
    //         searchInUPC = true;
    //       } else {
    //         whereClause[Op.or] = [
    //           { Item_Number: { [Op.like]: searchValue } },
    //           { Description: { [Op.like]: searchValue } },
    //           { ALT_Description2: { [Op.like]: searchValue } },
    //         ];
    //       }
    //     }
    //   }
    //   const { count: totalCount, rows: productList } = await Inventory.findAndCountAll({
    //     attributes: [
    //       'Pack',
    //       'Description',
    //       'Item_Number',
    //       'CaseCount',
    //       'UOM',
    //       'Price1',
    //       'Price2',
    //       'BaseCost',
    //       'Invoice_Cost',
    //       'AvgCost',
    //       'NetCost',
    //       'eCommerce',
    //       'I_Inactive',
    //       'Date_Created',
    //       'OTP_Number',
    //       'Price_Subclass'
    //     ],
    //     where: whereClause,
    //     include: [
    //       {
    //         model: SalesCategory,
    //         as: 'SalesCategory',
    //         attributes: ['Category_Desc'],
    //         required: false
    //       },
    //       {
    //         model: PriceClass,
    //         as: 'PriceClass',
    //         attributes: ['Class_Desc'],
    //         required: false
    //       },
    //       {
    //         model: InventoryStatus,
    //         as: 'inventoryStatus',
    //         attributes: ['Inventory_OnHand'],
    //         required: false
    //       },
    //       {
    //         model: InventoryUPC,
    //         as: 'UPCList',
    //         attributes: ['UPC_Number'],
    //         where: {
    //           Status: 0,
    //           ...(searchInUPC ? { UPC_Number: { [Op.like]: `%${search}%` } } : {}),
    //         },
    //         required: searchInUPC
    //       },
    //     ],
    //     order: [['Date_Created', 'DESC']],
    //     limit,
    //     offset: (page - 1) * limit,
    //     logging: console.log
    //   });
    //   const finalProductList = await Promise.all(productList.map(async (e: any) => {
    //     const productImage = await ProductImage.findOne({
    //       where: {
    //         product_number: e.Item_Number.toString(),
    //         isAllow: true
    //       },
    //     });
    //     let price = await getDiscount(Number(e.Item_Number), Number(user.id));
    //     if (!price) {
    //       price = await getFirstValidPrice(e);
    //     }
    //     const isDiscounted = await hasDiscountedItem(e.Item_Number, e.Price_Subclass)
    //     const inventoryOnHand = await getInventoryOnHand(e.Item_Number)
    //     const taxRate = await getTaxRate(e.OTP_Number)
    //     let allowToOrder = true;
    //     if (!wareHouseSetting?.retailer?.allowOrderInventoryUnAvaible && inventoryOnHand <= 0) {
    //       allowToOrder = false;
    //     }
    //     return {
    //       Pack: e.Pack,
    //       Description: e.Description,
    //       Item_Number: e.Item_Number,
    //       CaseCount: e.CaseCount,
    //       UOM: e.UOM,
    //       isDiscounted,
    //       Price1: e.Price1,
    //       Tax_Rate: taxRate,
    //       OTP_Number: e.OTP_Number,
    //       price: price,
    //       priceWithTax: price + taxRate,
    //       BaseCost: e.BaseCost,
    //       Invoice_Cost: e.Invoice_Cost,
    //       AvgCost: e.AvgCost,
    //       NetCost: e.NetCost,
    //       UPCList: e.UPCList,
    //       Inventory_OnHand: inventoryOnHand || 0,
    //       allowToOrder,
    //       showTheInventoryStock: wareHouseSetting?.retailer?.showStock || false,
    //       showLowStock: wareHouseSetting?.retailer?.showStock ? false : inventoryOnHand < wareHouseSetting?.itemGlobal?.InventoryThreshold,
    //       showWithOutPrice: wareHouseSetting?.retailer?.showWithOutPrice || false,
    //       SalesCategory: e.SalesCategory?.Category_Desc || null,
    //       PriceClass: e.PriceClass?.Class_Desc || null,
    //       showDistributorImage: productImage?.isAllow ?? false,
    //       distributorImage: productImage?.img_url || null,
    //       masterImage: `${process.env.AZUREIMAGESERVER}${e.UPCList?.[0]?.UPC_Number}.jpg`,
    //     };
    //   }));
    //   return {
    //     totalCount,
    //     page,
    //     limit,
    //     finalProductList,
    //   };
    // }
    async getInventoryItems(query, user) {
        let { page = 1, limit = 10, salesCategoryId, search, priceClassId, masterSearch } = query;
        let wareHouseSetting = await setting_model_1.default.findOne({});
        wareHouseSetting = wareHouseSetting?.dataValues || null;
        page = Number(page);
        limit = Number(limit);
        let whereClause = {
            I_Inactive: false,
        };
        let searchInUPC = false;
        if (masterSearch && typeof masterSearch === 'string') {
            const masterArray = masterSearch.split(',').map(i => i.trim());
            whereClause.Item_Number = { [sequelize_1.Op.in]: masterArray };
        }
        else {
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
        }
        // === UPC JOIN logic ===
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
        const discountMap = await (0, helper_1.getDiscountsForItemNumbers)(itemNumbers, user.id);
        const inventoryMap = await (0, helper_1.getInventoryMap)(itemNumbers);
        const taxMap = await (0, helper_1.getTaxRateMap)(otpNumbers);
        // === Final mapping ===
        const finalProductList = await Promise.all(productList.map(async (e) => {
            const itemStr = e.Item_Number.toString();
            const productImage = imageMap.get(itemStr) || null;
            const inventoryOnHand = inventoryMap[e.Item_Number] ?? 0;
            const taxRate = taxMap[e.OTP_Number] ?? 0;
            let price = discountMap[e.Item_Number] ?? await (0, helper_1.getFirstValidPrice)(e);
            const isDiscounted = await (0, helper_1.hasDiscountedItem)(e.Item_Number, e.Price_Subclass);
            const productLimit = await (0, helper_1.getProductLimit)(e.Item_Number);
            let allowToOrder = true;
            if (!wareHouseSetting?.retailer?.allowOrderInventoryUnAvaible && inventoryOnHand <= 0) {
                allowToOrder = false;
            }
            return {
                Pack: e.Pack,
                Description: e.Description,
                Item_Number: e.Item_Number,
                CaseCount: e.CaseCount,
                UOM: e.UOM,
                isDiscounted,
                Price1: e.Price1,
                Tax_Rate: taxRate,
                OTP_Number: e.OTP_Number,
                price,
                priceWithTax: price + taxRate,
                BaseCost: e.BaseCost,
                Invoice_Cost: e.Invoice_Cost,
                AvgCost: e.AvgCost,
                NetCost: e.NetCost,
                hasProductLimit: productLimit ? true : false,
                productLimit,
                UPCList: e.UPCList,
                Inventory_OnHand: inventoryOnHand,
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
            totalCount,
            page,
            limit,
            totalPages: Math.ceil(totalCount / limit),
            finalProductList
        };
    }
    async getInventoryItemByItemNumber(itemNumber) {
        const data = await inventory_model_1.Inventory.findOne({
            where: { Item_Number: itemNumber },
        });
        if (!data)
            throw new AppError_1.AppError("Item not found", 404);
        return data;
    }
    async getDeliveryCharge(customerId) {
        const findInCustomer = await customer_model_1.Customer.findOne({
            where: {
                C_Number: customerId
            },
        });
        if (findInCustomer?.Delivery_Charge) {
            if (findInCustomer.Delivery_Amount) {
                return findInCustomer.Delivery_Amount;
            }
            const findInDeliveryCharge = await deliveryCharges_model_1.DeliveryCharge.findOne({
                where: {
                    Del_ID: findInCustomer.Delivery_ID
                },
                attributes: ["Del_Amount"]
            });
            return findInDeliveryCharge?.Del_Amount;
        }
        else {
            const findInDeliveryCharge = await deliveryCharges_model_1.DeliveryCharge.findOne({
                attributes: ["Del_Amount"]
            });
            return findInDeliveryCharge?.Del_Amount;
        }
        return 0;
    }
    async getBannerData() {
        const data = await banner_model_1.default.findAll({
            where: {
                isActive: true,
                status: true,
                endDate: { [sequelize_1.Op.gt]: new Date() }
            }
        });
        return data;
    }
    async getProductData(ids) {
        const data = await inventory_model_1.Inventory.findAll({
            where: {
                id: ids
            }
        });
        return data;
    }
    async getAllInventoryData() {
        const inventory = await inventory_model_1.Inventory.findAll();
        return inventory;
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
                        bannerData.inventoryItems = inventoryData.map((item) => item.Description);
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
    // Cart CRUD Operations
    async addToCart(cartData) {
        // Check if item already exists in cart for this customer
        const existingCartItem = await retailerCart_model_1.default.findOne({
            where: {
                Customer_Number: cartData.Customer_Number,
                Item_Number: cartData.Item_Number,
                isActive: true
            }
        });
        if (existingCartItem) {
            // Update existing cart item
            const newQty = existingCartItem.Qty + cartData.Qty;
            const newTotalPrice = existingCartItem.TotalPrice + cartData.TotalPrice;
            const newTotalPriceWithTax = existingCartItem.TotalPriceWithTax + cartData.TotalPriceWithTax;
            await existingCartItem.update({
                Qty: newQty,
                TotalPrice: newTotalPrice,
                TotalPriceWithTax: newTotalPriceWithTax
            });
            return existingCartItem;
        }
        else {
            // Create new cart item
            const newCartItem = await retailerCart_model_1.default.create(cartData);
            return newCartItem;
        }
    }
    async getCartItems(customerNumber) {
        const cartItems = await retailerCart_model_1.default.findAll({
            where: {
                Customer_Number: customerNumber,
                isActive: true
            },
            order: [['createdAt', 'DESC']]
        });
        const findTheLimit = await retailer_model_1.Retailer.findOne({
            where: {
                Customer_Number: customerNumber,
                isActive: true
            }
        });
        const finalCartItems = await Promise.all(cartItems.map(async (es) => {
            const e = es.dataValues;
            const productImage = await product_model_1.ProductImage.findOne({
                where: {
                    product_number: e.Item_Number.toString(),
                    isAllow: true
                },
            });
            let price = await (0, helper_1.getDiscount)(Number(e.Item_Number), Number(e.Customer_Number));
            if (!price) {
                const data = await inventory_model_1.Inventory.findByPk(e.Item_Number);
                price = await (0, helper_1.getFirstValidPrice)(data?.dataValues);
            }
            const product = await inventory_model_1.Inventory.findByPk(e.Item_Number);
            const inventoryOnHand = await (0, helper_1.getInventoryOnHand)(e.Item_Number);
            let wareHouseSetting = await setting_model_1.default.findOne({});
            wareHouseSetting = wareHouseSetting?.dataValues || null;
            let allowToOrder = true;
            if (wareHouseSetting?.retailer?.allowOrderInventoryUnAvaible) {
                allowToOrder = true;
            }
            else if (!wareHouseSetting?.retailer?.allowOrderInventoryUnAvaible && inventoryOnHand <= 0) {
                allowToOrder = false;
            }
            const productLimit = await (0, helper_1.getProductLimit)(e.Item_Number);
            return {
                Description: product.Description,
                // Description: product.Description,
                Item_Number: e.Item_Number,
                CaseCount: product.CaseCount,
                UOM: product.UOM,
                Price1: product.Price1,
                price: price,
                hasProductLimit: productLimit ? true : false,
                productLimit,
                Inventory_OnHand: inventoryOnHand || 0,
                allowToOrder,
                showTheInventoryStock: wareHouseSetting?.retailer?.showStock || false,
                showLowStock: wareHouseSetting?.retailer?.showStock ? false : inventoryOnHand < wareHouseSetting?.itemGlobal?.InventoryThreshold,
                showWithOutPrice: wareHouseSetting?.retailer?.showWithOutPrice || false,
                BaseCost: product.BaseCost,
                Invoice_Cost: product.Invoice_Cost,
                AvgCost: product.AvgCost,
                NetCost: product.NetCost,
                placedBySalesPerson: e.placedBySalesPerson,
                isPriceChanged: e?.Price != price,
                UPCList: product.UPCList,
                oldPrice: Number(e?.Price),
                newPrice: price,
                showDistributorImage: productImage?.isAllow ?? false,
                distributorImage: productImage?.img_url || null,
                masterImage: `${process.env.AZUREIMAGESERVER}${product.UPCList?.[0]?.UPC_Number}.jpg`,
                Product: e
            };
        }));
        const totalItems = cartItems.reduce((sum, item) => sum + item.Qty, 0);
        const totalAmount = cartItems.reduce((sum, item) => sum + Number(item.TotalPrice), 0);
        const totalAmountWithTax = cartItems.reduce((sum, item) => sum + Number(item.TotalPriceWithTax), 0);
        return {
            finalCartItems,
            totalItems,
            totalAmountWithTax,
            userItemLimitQty: findTheLimit?.maxOrderLimit,
            userLimitMinOrderAmount: findTheLimit?.minOrderAmount,
            totalAmount
        };
    }
    async updateCartItem(cartItemId, updateData) {
        const cartItem = await retailerCart_model_1.default.findByPk(cartItemId);
        if (!cartItem) {
            throw new AppError_1.AppError("Cart item not found", 404);
        }
        if (!cartItem.isActive) {
            throw new AppError_1.AppError("Cart item is inactive", 400);
        }
        await cartItem.update(updateData);
        return cartItem;
    }
    async removeFromCart(cartItemId) {
        const cartItem = await retailerCart_model_1.default.findByPk(cartItemId);
        if (!cartItem) {
            throw new AppError_1.AppError("Cart item not found", 404);
        }
        // Soft delete by setting isActive to false
        await cartItem.update({ isActive: false });
        return { message: "Item removed from cart successfully" };
    }
    async clearCart(customerNumber) {
        const result = await retailerCart_model_1.default.update({ isActive: false }, {
            where: {
                Customer_Number: customerNumber,
                isActive: true
            }
        });
        return { message: "Cart cleared successfully", affectedRows: result[0] };
    }
    async getCartItemById(cartItemId) {
        const cartItem = await retailerCart_model_1.default.findByPk(cartItemId);
        if (!cartItem) {
            throw new AppError_1.AppError("Cart item not found", 404);
        }
        return cartItem;
    }
    async getWareHouseProfileDetails() {
        const data = await setting_model_1.default.findOne({
            attributes: ['warehouseProfile']
        });
        return data?.dataValues;
    }
    async getCartSummary(customerNumber) {
        const cartItems = await retailerCart_model_1.default.findAll({
            where: {
                Customer_Number: customerNumber,
                isActive: true
            },
            attributes: [
                'Qty',
                'TotalPrice'
            ]
        });
        const totalItems = cartItems.reduce((sum, item) => sum + item.Qty, 0);
        const totalAmount = cartItems.reduce((sum, item) => sum + Number(item.TotalPrice), 0);
        return {
            totalItems,
            totalAmount: Number(totalAmount.toFixed(2)),
            itemCount: cartItems.length
        };
    }
    async placeOrder(orderData, req) {
        const { shippingDetails } = orderData;
        const isWebOrder = req.headers['is-web-order'];
        const isWeb = isWebOrder === 'true' ? true : false;
        let findPersonLimit = await retailer_model_1.Retailer.findOne({ where: { Customer_Number: req.user.id } });
        findPersonLimit = findPersonLimit?.dataValues || null;
        console.log(findPersonLimit, 'findPersonLimit');
        let userItemLimitQty = findPersonLimit?.maxOrderLimit || 0;
        if (userItemLimitQty <= findPersonLimit?.todayOrderCount) {
            throw new AppError_1.AppError("Limitation exceeded: Daily order limit reached.", 400);
        }
        let settings = await setting_model_1.default.findOne({});
        settings = settings?.dataValues || null;
        const isTimeOut = settings?.warehouseProfile?.cutOffTime || 0;
        console.log(isTimeOut, 'isTimeOut-->');
        const checkTime = (0, helper_1.checkTimeOut)(isTimeOut);
        if (!checkTime) {
            throw new AppError_1.AppError("Time out: Order time out.", 400);
        }
        const { orderPlayload, Delivery_Charge } = orderData;
        // Get customer and route info
        const customer = await customer_model_1.Customer.findOne({ where: { C_Number: req.user.id } });
        const customerRoutes = await customerRoutes_model_1.CustomerRoute.findOne({ where: { C_Number: req.user.id } });
        if (!customer) {
            throw new AppError_1.AppError("Customer not found", 404);
        }
        // Prepare dynamic header data
        const orderHeaderObject = {
            C_Number: req.user.id,
            S_Number: customer.C_Salesman || 0,
            Order_Source: isWeb ? 13 : 12,
            AR_C_Number: customer.C_StatementAccount || 0,
            Jurisdiction_State: customer.Jurisdiction_State || '',
            Jurisdiction_County: customer.Jurisdiction_County || '',
            Jurisdiction_City: customer.Jurisdiction_City || '',
            Route_Number: customerRoutes?.Route_Number || 101,
            Stop_Number: customerRoutes?.Stop_Number || 65,
            Delivery_ID: customer.Delivery_ID || 0,
            User_ID: 0,
            Reference: `CUS-${customer.C_Number}`,
            Invoice_Type: customer.C_InvoiceFormat || 0,
            Invoice_Deposit: 0,
            Delivery_Charge: Delivery_Charge || 0,
            Other_Charge: customer.Other_Amount || 0,
            Invoice_Total: 0,
            Sales_Taxable: 0,
            Sales_NonTaxable: 0,
            Cig20: 0,
            Cig10tax: 0,
            Cig20tax: 0,
            Cig25tax: 0,
            POS_ChangeDue: 0,
            Points: 0,
            Total_Weight: 0,
            Delivery_Charge_Select: !!customer.Delivery_Charge,
            Other_Charge_Select: !!customer.Other_Amount,
        };
        // Combine with defaults (exclude Order_Number since it's auto-increment)
        const { Order_Number, ...defaultValues } = (0, order_1.getDefaultOrderValues)();
        const finalOrderHeader = {
            ...defaultValues,
            ...orderHeaderObject,
        };
        // Ensure no null values in required fields
        Object.keys(finalOrderHeader).forEach(key => {
            if (finalOrderHeader[key] === null || finalOrderHeader[key] === undefined) {
                if (typeof finalOrderHeader[key] === 'number') {
                    finalOrderHeader[key] = 0;
                }
                else if (typeof finalOrderHeader[key] === 'boolean') {
                    finalOrderHeader[key] = false;
                }
                else if (typeof finalOrderHeader[key] === 'string') {
                    finalOrderHeader[key] = '';
                }
            }
        });
        let orderHeaderCreated;
        try {
            orderHeaderCreated = await orderHeader_model_1.OrderHeader.create(finalOrderHeader);
        }
        catch (error) {
            throw new AppError_1.AppError('Failed to create order header', 500);
        }
        // Fetch products and options
        const itemNumbers = orderPlayload.map(item => item.Item_Number);
        const [products, optionDefsValues] = await Promise.all([
            inventory_model_1.Inventory.findAll({ where: { Item_Number: itemNumbers }, raw: true }),
            optionDefsValue_model_1.OptionDefsValues.findOne({ where: { ID_Number: 4003 }, raw: true })
        ]);
        const productMap = new Map(products.map(product => [product.Item_Number, product]));
        const orderDetails = orderPlayload.map((item, index) => {
            const product = productMap.get(item.Item_Number);
            if (!product) {
                throw new AppError_1.AppError(`Product with Item_Number ${item.Item_Number} not found`, 404);
            }
            if (item.Qty <= 0) {
                throw new AppError_1.AppError(`Invalid quantity for item ${item.Item_Number}`, 400);
            }
            const orderDetail = {
                Order_Number: orderHeaderCreated.Order_Number,
                Item_Number: item.Item_Number,
                Line_Number: index + 1,
                Sales_Category: product.Sales_Category,
                OTP_Number: product.OTP_Number,
                Quantity_Ordered: item.Qty,
                Quantity_Shipped: item.Qty,
                Pack: product.Pack,
                UOM: product.UOM,
                Price: item.Price,
                Price_Reference: item.Price,
                Retail: product.Retail1,
                NetCost: product.NetCost,
                BaseCost: product.BaseCost,
                Invoice_Cost: product.Invoice_Cost,
                AvgCost: product.AvgCost,
                OTP_Amount_State: item.Tax_Rate || 0,
                OTP_Amount_County: 0,
                OTP_Amount_City: 0,
                DepositAmount: product.DepositAmount,
                Price_Subclass: product.Price_Subclass,
                OffInvoice_Amount: 0,
                OffInvoice_OffCost: 0,
                OffInvoice_Special: false,
                EBT: product.EBT,
                Points: product.Points,
                STAMP_Qty: optionDefsValues?.Option_Value || 0,
                ItemDescription: product.Description,
                CaseWeight: product.CaseWeight,
                CaseCount: product.CaseCount,
                CasesPerPallet: product.CasesPerPallet,
            };
            return {
                ...(0, order_1.getDefaultOrderDetailValues)(),
                ...orderDetail
            };
        });
        try {
            await orderDetail_model_1.OrderDetail.bulkCreate(orderDetails);
            console.log('Order details created successfully');
        }
        catch (error) {
            throw new AppError_1.AppError('Failed to create order details', 500);
        }
        await retailerCart_model_1.default.update({ isActive: false }, { where: { Customer_Number: req.user.id } });
        await retailer_model_1.Retailer.update({ todayOrderCount: findPersonLimit?.todayOrderCount + 1 }, { where: { Customer_Number: req.user.id } });
        let orderOptionValue = shippingDetails.method + '--' + shippingDetails.selectedTimeSlot + '--' + shippingDetails.instructions;
        if (shippingDetails.method === 'delivery') {
            orderOptionValue = shippingDetails.method + '--' + shippingDetails.instructions;
        }
        await orderHeaderExt_model_1.default.create({
            Order_Number: orderHeaderCreated.Order_Number,
            Order_Option: 0,
            Order_OptionValue: orderOptionValue
        });
        await orderHistory_model_1.OrderHistory.create({
            C_Number: req.user.id,
            Order_Number: orderHeaderCreated.Order_Number,
            order_Source: isWeb ? 'Web' : 'App',
            isActive: true
        });
        // Send order confirmation email to customer
        try {
            (0, order_1.sendEmailToOrder)(orderHeaderCreated, orderDetails, customer, Delivery_Charge);
        }
        catch (error) {
            console.log(error, 'error-->');
        }
        return {
            orderHeader: orderHeaderCreated,
            orderDetails,
            message: "Order placed successfully"
        };
    }
    async getOrderHistoryByProductNumber(productNumber, retailerId) {
        // Find order details for the specific product with order header information
        const orderDetails = await orderDetail_model_1.OrderDetail.findAll({
            where: {
                Item_Number: productNumber,
            },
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
                'ItemDescription',
                'CaseWeight',
                'CaseCount',
                'CasesPerPallet'
            ],
            include: [
                {
                    model: orderHeader_model_1.OrderHeader,
                    as: 'orderHeader',
                    where: { C_Number: retailerId },
                    attributes: ['Order_Number', 'Order_Date', 'C_Number'],
                    required: true
                },
                {
                    model: inventory_model_1.Inventory,
                    as: 'inventory',
                    attributes: [
                        'Item_Number',
                        'Description',
                    ],
                    include: [
                        {
                            model: inventoryUpc_model_1.InventoryUPC,
                            as: 'UPCList',
                            attributes: ['UPC_Number'],
                            where: {
                                Status: 0,
                            },
                        }
                    ]
                }
            ],
            order: [['Order_Number', 'DESC']],
            limit: 30
        });
        // Add product image to each order detail
        const result = await Promise.all(orderDetails.map(async (detail) => {
            // Get product image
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
                masterImage: `${process.env.AZUREIMAGESERVER}${detail.inventory.UPCList?.[0]?.UPC_Number}.jpg`,
            };
        }));
        return result;
    }
    async getAccountReceivablesList(query, req) {
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        const search = query.search?.trim() || '';
        const tab = (query.tab || 'charges').trim().toLowerCase();
        const offset = (page - 1) * limit;
        const cNumber = req.user?.id;
        if (!cNumber) {
            throw new AppError_1.AppError('Unauthorized: Retailer ID missing', 401);
        }
        const whereCondition = {
            C_Number: cNumber,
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
        // Search conditions
        const searchConditions = [];
        if (search) {
            const searchLower = search.toLowerCase();
            const isNumeric = !isNaN(Number(search));
            const searchNumber = isNumeric ? Number(search) : null;
            const mappedTypes = {
                invoice: 'I',
                adjustments: 'A',
                return: 'R',
                credit: 'C',
            };
            const matchType = Object.entries(mappedTypes).find(([key]) => key.startsWith(searchLower));
            if (tab === 'charges') {
                if (matchType && ['I', 'A', 'R'].includes(matchType[1])) {
                    searchConditions.push({ AR_Type: matchType[1] });
                }
                if (isNumeric) {
                    searchConditions.push({ Invoice_Number: { [sequelize_1.Op.like]: `%${search}%` } });
                }
            }
            if (tab === 'payments') {
                searchConditions.push({ AR_Ref: { [sequelize_1.Op.like]: `%${search}%` } });
                searchConditions.push(sequelize_1.Sequelize.where(sequelize_1.Sequelize.fn('LOWER', sequelize_1.Sequelize.col('arDefinition.AR_SubTypeRef')), {
                    [sequelize_1.Op.like]: `%${searchLower}%`,
                }));
            }
            if (tab === 'refunds') {
                searchConditions.push({ AR_Ref: { [sequelize_1.Op.like]: `%${search}%` } });
                if (matchType && ['C', 'R'].includes(matchType[1])) {
                    searchConditions.push({ AR_Type: matchType[1] });
                }
                if (isNumeric) {
                    searchConditions.push({ Invoice_Number: { [sequelize_1.Op.like]: `%${search}%` } });
                    searchConditions.push({ C_Number: { [sequelize_1.Op.like]: `%${search}%` } });
                }
            }
            if (tab !== 'refunds' && searchConditions.length > 0) {
                whereCondition[sequelize_1.Op.or] = searchConditions;
            }
        }
        // Includes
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
                        attributes: ['Invoice_Number', 'P_Number'],
                    },
                ],
            });
        }
        const { count: totalCount, rows } = await custReceivables_model_1.CustReceivables.findAndCountAll({
            where: whereCondition,
            limit,
            offset,
            distinct: true,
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
        // Post-filtering for refunds (nested detail search)
        let filteredRows = rows;
        if (tab === 'refunds' && search) {
            const searchLower = search.toLowerCase();
            const searchNumber = !isNaN(Number(search)) ? Number(search) : null;
            const mappedTypes = {
                credit: 'C',
                return: 'R',
            };
            const matchType = Object.entries(mappedTypes).find(([label]) => label.startsWith(searchLower));
            filteredRows = rows.filter((row) => {
                const mainMatch = (searchNumber !== null && row.Invoice_Number?.toString().includes(search)) ||
                    (searchNumber !== null && row.C_Number?.toString().includes(search)) ||
                    (row.AR_Ref && row.AR_Ref.toLowerCase().includes(searchLower)) ||
                    (matchType && row.AR_Type === matchType[1]);
                const detailsMatch = row.details?.some((detail) => (searchNumber !== null && detail.P_Number_AppliedTo?.toString().includes(search)) ||
                    (searchNumber !== null &&
                        detail.invoiceTransaction?.Invoice_Number?.toString().includes(search)));
                return mainMatch || detailsMatch;
            });
        }
        const accountReceivablesList = filteredRows.map((item) => {
            const amount = Number(item.AR_Amount || 0);
            const applied = Number(item.AR_Applied || 0);
            const balance = amount - applied;
            if (tab === 'payments') {
                const subType = item.arDefinition?.AR_SubTypeRef?.trim() || 'N/A';
                const reference = (item.AR_Ref && item.AR_Ref !== '0' ? item.AR_Ref : '') ||
                    (item.Invoice_Number && item.Invoice_Number !== 0
                        ? item.Invoice_Number.toString()
                        : '0');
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
                    item.Invoice_Number ||
                    0;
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
        const allDueRecords = await custReceivables_model_1.CustReceivables.findAll({
            where: {
                C_Number: cNumber,
                AR_Type: whereCondition.AR_Type,
            },
            attributes: ['AR_Amount', 'AR_Applied'],
        });
        const totalDue = allDueRecords.reduce((sum, rec) => {
            const amt = Number(rec.AR_Amount || 0);
            const app = Number(rec.AR_Applied || 0);
            return sum + (amt - app);
        }, 0);
        const currentDue = Number(totalDue.toFixed(2));
        return {
            totalCount: tab === 'refunds' && search ? filteredRows.length : totalCount,
            page,
            limit,
            currentDue,
            accountReceivablesList,
        };
    }
    async getOrderHistory(customerNumber, query) {
        let { page = 1, limit = 10, search, startDate, endDate } = query;
        page = parseInt(page) || 1;
        limit = parseInt(limit) || 10;
        const offset = (page - 1) * limit;
        // Build where clause for OrderHeader
        let whereClause = { C_Number: customerNumber, Order_Deleted: false };
        // Add search functionality if provided
        if (search) {
            const searchLower = search.toLowerCase();
            // Check if search is for order source names
            let orderSourceCondition = null;
            if (searchLower === 'web' || searchLower === 'app' || searchLower === 'erp') {
                if (searchLower === 'web') {
                    orderSourceCondition = 13;
                }
                else if (searchLower === 'app') {
                    orderSourceCondition = 12;
                }
                else if (searchLower === 'erp') {
                    // ERP is everything else (not 12 or 13)
                    whereClause[sequelize_1.Op.and] = [
                        { Order_Source: { [sequelize_1.Op.notIn]: [12, 13] } }
                    ];
                }
            }
            if (orderSourceCondition) {
                whereClause[sequelize_1.Op.or] = [
                    { Order_Number: { [sequelize_1.Op.like]: `%${search}%` } },
                    { Order_Source: orderSourceCondition }
                ];
            }
            else {
                whereClause[sequelize_1.Op.or] = [
                    { Order_Number: { [sequelize_1.Op.like]: `%${search}%` } },
                    { Order_Source: { [sequelize_1.Op.like]: `%${search}%` } }
                ];
            }
        }
        // Add date filtering if provided
        if (startDate || endDate) {
            whereClause.Order_Date = {};
            if (startDate) {
                whereClause.Order_Date[sequelize_1.Op.gte] = startDate;
            }
            if (endDate) {
                whereClause.Order_Date[sequelize_1.Op.lte] = endDate;
            }
        }
        // Get order headers with pagination
        const { count: totalCount, rows: orderHeaders } = await orderHeader_model_1.OrderHeader.findAndCountAll({
            where: whereClause,
            attributes: [
                'Order_Number',
                'Order_Date',
                'User_ID',
                'Order_Source'
            ],
            order: [['Order_Number', 'DESC']],
            limit,
            offset
        });
        // Get order details with quantity sums for each order
        const orderNumbers = orderHeaders.map((header) => header.Order_Number);
        const orderDetailsWithSums = await orderDetail_model_1.OrderDetail.findAll({
            where: {
                Order_Number: { [sequelize_1.Op.in]: orderNumbers }
            },
            attributes: [
                'Order_Number',
                [sequelize_1.Sequelize.fn('SUM', sequelize_1.Sequelize.col('Quantity_Ordered')), 'totalQuantity']
            ],
            group: ['Order_Number'],
            raw: true
        });
        // Create a map for quick lookup
        const quantityMap = new Map(orderDetailsWithSums.map((detail) => [detail.Order_Number, detail.totalQuantity]));
        // Combine order headers with their total quantities
        const result = orderHeaders.map((header) => {
            // Map Order_Source to readable names
            let orderSourceName = 'ERP';
            if (header.Order_Source === 13) {
                orderSourceName = 'Web';
            }
            else if (header.Order_Source === 12) {
                orderSourceName = 'App';
            }
            return {
                Order_Number: header.Order_Number,
                Order_Date: header.Order_Date,
                User_ID: header.User_ID,
                Order_Source: header.Order_Source,
                Order_Source_Name: orderSourceName,
                totalQuantity: quantityMap.get(header.Order_Number) || 0
            };
        });
        return {
            totalCount,
            page,
            limit,
            totalPages: Math.ceil(totalCount / limit),
            data: result
        };
    }
    async getOrderHistoryByOrderNumber(orderNumber, query) {
        let { page = 1, limit = 10 } = query;
        page = Number(query.page || query['page ']) || 1;
        limit = Number(query.limit || query['limit ']) || 10;
        const offset = (page - 1) * limit;
        // Fetch order header
        const orderHeader = await orderHeader_model_1.OrderHeader.findByPk(orderNumber, {
            attributes: [
                'Order_Number',
                'Order_Date',
                'User_ID',
                'Order_Source',
                'Delivery_Charge'
            ]
        });
        // Get total count of order lines
        const totalCount = await orderDetail_model_1.OrderDetail.count({
            where: { Order_Number: orderNumber }
        });
        // Fetch full order details (no pagination) to calculate totals
        const allOrderDetails = await orderDetail_model_1.OrderDetail.findAll({
            where: { Order_Number: orderNumber },
            attributes: [
                'Price',
                'OTP_Amount_State',
                'Quantity_Ordered',
                'OffInvoice_Amount',
                'DepositAmount'
            ]
        });
        // Totals calculation
        let totalPrice = 0;
        let totalDiscount = 0;
        let totalDeposit = 0;
        for (const detail of allOrderDetails) {
            const price = Number(detail.Price || 0);
            const quantity = Number(detail.Quantity_Ordered || 0);
            totalPrice += (price) * quantity;
            totalDiscount += Number(detail.OffInvoice_Amount || 0);
            totalDeposit += Number(detail.DepositAmount || 0);
        }
        // Fetch paginated order details with inventory and UPC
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
    async getNewItems(user) {
        let whereClause = {
            I_Inactive: false,
        };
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
                    },
                    required: false
                }
            ],
            order: [['Date_Created', 'DESC']],
            limit: 10,
        });
        const finalProductList = await Promise.all(productList.map(async (e) => {
            const productImage = await product_model_1.ProductImage.findOne({
                where: {
                    product_number: e.Item_Number.toString(),
                    isAllow: true
                },
            });
            let price = await (0, helper_1.getDiscount)(Number(e.Item_Number), Number(user.id));
            if (!price) {
                price = await (0, helper_1.getFirstValidPrice)(e);
            }
            return {
                Pack: e.Pack,
                Description: e.Description,
                Item_Number: e.Item_Number,
                CaseCount: e.CaseCount,
                UOM: e.UOM,
                Price1: e.Price1,
                price: price,
                UnitOunces: e.UnitOunces,
                BaseCost: e.BaseCost,
                Invoice_Cost: e.Invoice_Cost,
                AvgCost: e.AvgCost,
                NetCost: e.NetCost,
                UPCList: e.UPCList,
                SalesCategory: e.SalesCategory?.Category_Desc || null,
                PriceClass: e.PriceClass?.Class_Desc || null,
                showDistributorImage: productImage?.isAllow ?? false,
                distributorImage: productImage?.img_url || null,
                masterImage: `${process.env.AZUREIMAGESERVER}${e.UPCList?.[0]?.UPC_Number}.jpg`,
            };
        }));
        return {
            finalProductList,
        };
    }
    async getOrderedProducts(customerId, query) {
        let { page = 1, limit = 10, search, filter } = query;
        page = Number(page);
        limit = Number(limit);
        let wareHouseSetting = await setting_model_1.default.findOne({});
        wareHouseSetting = wareHouseSetting?.dataValues || null;
        // Calculate date range based on filter
        let dateFilter = {};
        if (filter) {
            const currentDate = new Date();
            let startDate;
            switch (filter) {
                case '1week':
                    startDate = new Date(currentDate.getTime() - 7 * 24 * 60 * 60 * 1000);
                    break;
                case '2week':
                    startDate = new Date(currentDate.getTime() - 14 * 24 * 60 * 60 * 1000);
                    break;
                case '3week':
                    startDate = new Date(currentDate.getTime() - 21 * 24 * 60 * 60 * 1000);
                    break;
                case '4week':
                    startDate = new Date(currentDate.getTime() - 28 * 24 * 60 * 60 * 1000);
                    break;
                case '5week':
                    startDate = new Date(currentDate.getTime() - 35 * 24 * 60 * 60 * 1000);
                    break;
                case '6week':
                    startDate = new Date(currentDate.getTime() - 42 * 24 * 60 * 60 * 1000);
                    break;
                case '7week':
                    startDate = new Date(currentDate.getTime() - 49 * 24 * 60 * 60 * 1000);
                    break;
                case '8week':
                    startDate = new Date(currentDate.getTime() - 56 * 24 * 60 * 60 * 1000);
                    break;
                case '9week':
                    startDate = new Date(currentDate.getTime() - 63 * 24 * 60 * 60 * 1000);
                    break;
                case '10week':
                    startDate = new Date(currentDate.getTime() - 70 * 24 * 60 * 60 * 1000);
                    break;
                case '11week':
                    startDate = new Date(currentDate.getTime() - 77 * 24 * 60 * 60 * 1000);
                    break;
                case '12week':
                    startDate = new Date(currentDate.getTime() - 84 * 24 * 60 * 60 * 1000);
                    break;
                default:
                    // No filter applied
                    break;
            }
            if (startDate) {
                dateFilter = {
                    Order_Date: {
                        [sequelize_1.Op.gte]: startDate
                    }
                };
            }
        }
        // First, get all order numbers that match the date filter and customer
        const allMatchingOrderHeaders = await orderHeader_model_1.OrderHeader.findAll({
            where: {
                C_Number: customerId,
                ...dateFilter
            },
            attributes: ['Order_Number', 'Order_Date', 'Invoice_Total', 'Order_Source'],
            order: [['Order_Date', 'DESC']],
            raw: true
        });
        const allOrderNumbers = allMatchingOrderHeaders.map((header) => header.Order_Number);
        if (allOrderNumbers.length === 0) {
            return {
                totalCount: 0,
                page,
                limit,
                totalPages: 0,
                data: [],
                filter: filter || 'all',
                search: search || ''
            };
        }
        // Build where clause for OrderDetail
        let matchingInventoryItems = [];
        // Add search functionality for OrderDetail
        let matchingItemNumbers = undefined;
        if (search) {
            const matchingInventoryItems = await inventory_model_1.Inventory.findAll({
                where: {
                    [sequelize_1.Op.or]: [
                        { Item_Number: { [sequelize_1.Op.like]: `%${search}%` } },
                        { Description: { [sequelize_1.Op.like]: `%${search}%` } },
                        { ALT_Description2: { [sequelize_1.Op.like]: `%${search}%` } },
                    ],
                },
                attributes: ['Item_Number'],
                raw: true,
            });
            matchingItemNumbers = matchingInventoryItems.map(item => item.Item_Number);
        }
        let orderDetailWhereClause = {
            Order_Number: { [sequelize_1.Op.in]: allOrderNumbers }
        };
        if (matchingItemNumbers && matchingItemNumbers.length > 0) {
            orderDetailWhereClause.Item_Number = { [sequelize_1.Op.in]: matchingItemNumbers };
        }
        // Get total count of order details
        const totalCount = await orderDetail_model_1.OrderDetail.count({
            where: orderDetailWhereClause,
            distinct: true,
            col: 'Item_Number'
        });
        const orderDetails = await orderDetail_model_1.OrderDetail.findAll({
            where: orderDetailWhereClause,
            attributes: [
                ['Item_Number', 'Item_Number'],
                [sequelize_1.Sequelize.fn('SUM', sequelize_1.Sequelize.col('Quantity_Ordered')), 'total_Ordered'],
            ],
            group: ['OrderDetail.Item_Number'],
            order: [['total_Ordered', 'ASC']],
            limit,
            offset: (page - 1) * limit,
            raw: true,
        });
        console.log(orderDetails, 'orderDetails');
        for (const detail of orderDetails) {
            const inventoryData = await (0, helper_1.getInventoryFullItemNumber)(detail.Item_Number, customerId, search);
            detail.inventory = inventoryData;
        }
        const itemNumbers = orderDetails.map((e) => e.Item_Number);
        const otpNumbers = orderDetails.map((e) => e.inventory.OTP_Number);
        console.log(otpNumbers, 'otpNumbers');
        const productImages = await product_model_1.ProductImage.findAll({
            where: {
                product_number: { [sequelize_1.Op.in]: itemNumbers.map(String) },
                isAllow: true
            }
        });
        const imageMap = new Map(productImages.map(img => [img.product_number, img]));
        const discountMap = await (0, helper_1.getDiscountsForItemNumbers)(itemNumbers, customerId);
        const inventoryMap = await (0, helper_1.getInventoryMap)(itemNumbers);
        const taxMap = await (0, helper_1.getTaxRateMap)(otpNumbers);
        // Process the results to include product images and format the data
        const finalOrderDetails = await Promise.all(orderDetails.map(async (detail) => {
            console.log(detail, 'detail--->');
            const itemStr = detail.Item_Number.toString();
            const productImage = imageMap.get(itemStr) || null;
            const inventoryOnHand = inventoryMap[detail.Item_Number] ?? 0;
            const taxRate = taxMap[detail.inventory.OTP_Number] ?? 0;
            let price = discountMap[detail.Item_Number] ?? await (0, helper_1.getFirstValidPrice)(detail);
            const isDiscounted = await (0, helper_1.hasDiscountedItem)(detail.Item_Number, detail.inventory.Price_Subclass);
            let allowToOrder = true;
            if (!wareHouseSetting?.salesRep?.allowOrderInventoryUnAvaible && inventoryOnHand <= 0) {
                allowToOrder = false;
            }
            // Find the corresponding order header
            const orderHeader = allMatchingOrderHeaders.find((header) => header.Order_Number === detail.Order_Number);
            return {
                // Order information
                Order_Number: detail.Order_Number,
                Order_Date: orderHeader?.Order_Date,
                Invoice_Total: orderHeader?.Invoice_Total,
                price,
                priceWithTax: price + taxRate,
                isDiscounted,
                Tax_Rate: taxRate,
                showTheInventoryStock: wareHouseSetting?.salesRep?.showStock || false,
                showLowStock: wareHouseSetting?.salesRep?.showStock ? false : inventoryOnHand < wareHouseSetting?.itemGlobal?.InventoryThreshold,
                showWithOutPrice: wareHouseSetting?.salesRep?.showWithOutPrice || false,
                Inventory_OnHand: inventoryOnHand,
                // Order detail information
                Line_Number: detail.Line_Number,
                Item_Number: detail.Item_Number,
                Quantity_Ordered: detail.Quantity_Ordered,
                Quantity_Shipped: detail.Quantity_Shipped,
                Price: detail.Price,
                ItemDescription: detail.ItemDescription,
                CaseCount: detail.CaseCount,
                Pack: detail.Pack,
                allowToOrder,
                // Inventory information
                Description: detail.inventory.Description,
                ALT_Description2: detail.inventory.ALT_Description2,
                UOM: detail.inventory.UOM,
                Price1: detail.inventory.Price1,
                Price2: detail.inventory.Price2,
                BaseCost: detail.inventory.BaseCost,
                Invoice_Cost: detail.inventory.Invoice_Cost,
                AvgCost: detail.inventory.AvgCost,
                NetCost: detail.inventory.NetCost,
                eCommerce: detail.inventory.eCommerce,
                I_Inactive: detail.inventory.I_Inactive,
                Date_Created: detail.inventory.Date_Created,
                OTP_Number: detail.inventory.OTP_Number,
                // Calculated fields
                totalOrder: detail.total_Ordered,
                // Category information
                SalesCategory: detail.inventory.SalesCategory?.Category_Desc || null,
                PriceClass: detail.inventory.PriceClass?.Class_Desc || null,
                // UPC information
                UPCList: detail.inventory.UPCList,
                // Image information
                showDistributorImage: productImage?.isAllow ?? false,
                distributorImage: productImage?.img_url || null,
                masterImage: `${process.env.AZUREIMAGESERVER}${detail.inventory.UPCList?.[0]?.UPC_Number}.jpg`
            };
        }));
        return {
            totalCount,
            page,
            limit,
            totalPages: Math.ceil(totalCount / limit),
            data: finalOrderDetails,
            filter: filter || 'all',
            search: search || ''
        };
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
    async addToCartByScanner(upcNumber, userId) {
        const isUpcAvailable = await inventoryUpc_model_1.InventoryUPC.findOne({
            where: { UPC_Number: upcNumber }
        });
        if (!isUpcAvailable) {
            throw new AppError_1.AppError("Item not found", 400);
        }
        const findItem = await inventory_model_1.Inventory.findOne({
            where: {
                Item_Number: isUpcAvailable.Item_Number
            },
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
                'OTP_Number'
            ],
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
                    model: inventoryStatus_model_1.default,
                    as: 'inventoryStatus',
                    attributes: ['Inventory_OnHand'],
                    required: false
                },
                {
                    model: inventoryUpc_model_1.InventoryUPC,
                    as: 'UPCList',
                    attributes: ['UPC_Number']
                }
            ]
        });
        if (!findItem) {
            throw new AppError_1.AppError("Item details not found in Inventory", 404);
        }
        // Fetch supporting data
        const productImage = await product_model_1.ProductImage.findOne({
            where: {
                product_number: findItem.Item_Number.toString(),
                isAllow: true
            },
        });
        let price = await (0, helper_1.getDiscount)(Number(findItem.Item_Number), userId);
        if (!price) {
            price = await (0, helper_1.getFirstValidPrice)(findItem);
        }
        const inventoryOnHand = await (0, helper_1.getInventoryOnHand)(findItem.Item_Number);
        let taxRate = 0;
        if (findItem.OTP_Number)
            taxRate = await (0, helper_1.getTaxRate)(findItem.OTP_Number);
        let wareHouseSetting = await setting_model_1.default.findOne({});
        (userId); // You may have this from context/session
        let allowToOrder = true;
        if (wareHouseSetting?.retailer?.allowOrderInventoryUnAvaible) {
            allowToOrder = true;
        }
        else if (!wareHouseSetting?.retailer?.allowOrderInventoryUnAvaible && inventoryOnHand <= 0) {
            allowToOrder = false;
        }
        // Final enriched item structure
        const finalItem = {
            ...findItem.toJSON(),
            price,
            productImage,
            inventoryOnHand,
            taxRate,
            allowToOrder
        };
        const obj = {
            Qty: 1,
            Price: finalItem.price, // ✅ required
            Tax_Rate: finalItem.taxRate, // ✅ required
            TotalPrice: finalItem.price,
            TotalPriceWithTax: finalItem.price + finalItem.taxRate,
            Customer_Number: userId,
            Item_Number: finalItem.Item_Number,
            Price_With_Tax: finalItem.price + finalItem.taxRate
        };
        const existingCartItem = await retailerCart_model_1.default.findOne({
            where: {
                Customer_Number: obj.Customer_Number,
                Item_Number: obj.Item_Number,
                isActive: true
            }
        });
        if (existingCartItem) {
            await existingCartItem.update({
                Qty: existingCartItem.Qty + obj.Qty,
                TotalPrice: Number(existingCartItem.TotalPrice) + Number(obj.TotalPrice),
                TotalPriceWithTax: Number(existingCartItem.TotalPriceWithTax) + Number(obj.TotalPriceWithTax)
            });
            return existingCartItem;
        }
        else {
            return await retailerCart_model_1.default.create(obj);
        }
    }
    async addToCartMultiScanner(body, userId) {
        const { upcNumbers, isMultiple, arrayOfUpc } = body;
        // Common helper to get product details by UPC
        const getProductDetailByUPC = async (UPC) => {
            const isUpcAvailable = await inventoryUpc_model_1.InventoryUPC.findOne({
                where: { UPC_Number: UPC }
            });
            if (!isUpcAvailable) {
                return null;
            }
            const findItem = await inventory_model_1.Inventory.findOne({
                where: { Item_Number: isUpcAvailable.Item_Number },
                attributes: [
                    'Pack', 'Description', 'Item_Number', 'CaseCount', 'UOM',
                    'Price1', 'Price2', 'BaseCost', 'Invoice_Cost', 'AvgCost',
                    'NetCost', 'eCommerce', 'I_Inactive', 'Date_Created', 'OTP_Number'
                ],
                include: [
                    { model: salesCategory_model_1.default, as: 'SalesCategory', attributes: ['Category_Desc'], required: false },
                    { model: priceClass_model_1.PriceClass, as: 'PriceClass', attributes: ['Class_Desc'], required: false },
                    { model: inventoryStatus_model_1.default, as: 'inventoryStatus', attributes: ['Inventory_OnHand'], required: false },
                    { model: inventoryUpc_model_1.InventoryUPC, as: 'UPCList', attributes: ['UPC_Number'] }
                ]
            });
            if (!findItem) {
                throw new AppError_1.AppError(`Item details not found in Inventory for UPC: ${UPC}`, 404);
            }
            const productImage = await product_model_1.ProductImage.findOne({
                where: {
                    product_number: findItem.Item_Number.toString(),
                    isAllow: true
                }
            });
            let price = await (0, helper_1.getDiscount)(Number(findItem.Item_Number), userId);
            if (!price) {
                price = await (0, helper_1.getFirstValidPrice)(findItem);
            }
            const inventoryOnHand = await (0, helper_1.getInventoryOnHand)(findItem.Item_Number);
            let taxRate = 0;
            if (findItem.OTP_Number) {
                taxRate = await (0, helper_1.getTaxRate)(findItem.OTP_Number);
            }
            const wareHouseSetting = await setting_model_1.default.findOne({});
            let allowToOrder = true;
            if (!wareHouseSetting?.retailer?.allowOrderInventoryUnAvaible && inventoryOnHand <= 0) {
                allowToOrder = false;
            }
            return {
                ...findItem.toJSON(),
                price,
                productImage,
                inventoryOnHand,
                taxRate,
                allowToOrder
            };
        };
        // If single UPC scan
        if (!isMultiple) {
            const finalItem = await getProductDetailByUPC(upcNumbers);
            if (!finalItem) {
                throw new AppError_1.AppError(`Item not found for UPC: ${upcNumbers}`, 400);
            }
            const obj = {
                Qty: 1,
                Price: Number(finalItem.price),
                Tax_Rate: Number(finalItem.taxRate),
                TotalPrice: Number(finalItem.price),
                TotalPriceWithTax: Number(finalItem.price) + Number(finalItem.taxRate),
                Customer_Number: userId,
                Item_Number: finalItem.Item_Number,
                Price_With_Tax: Number(finalItem.price) + Number(finalItem.taxRate),
                isActive: true
            };
            const existingCartItem = await retailerCart_model_1.default.findOne({
                where: {
                    Customer_Number: obj.Customer_Number,
                    Item_Number: obj.Item_Number,
                    isActive: true
                }
            });
            if (existingCartItem) {
                await existingCartItem.update({
                    Qty: existingCartItem.Qty + obj.Qty,
                    TotalPrice: Number(existingCartItem.TotalPrice) + Number(obj.TotalPrice),
                    TotalPriceWithTax: Number(existingCartItem.TotalPriceWithTax) + Number(obj.TotalPriceWithTax)
                });
                return existingCartItem;
            }
            else {
                return await retailerCart_model_1.default.create(obj);
            }
        }
        // If multiple UPCs scan
        else {
            const results = [];
            for (const upc of arrayOfUpc) {
                const finalItem = await getProductDetailByUPC(upc);
                if (!finalItem) {
                    continue;
                }
                const obj = {
                    Qty: 1,
                    Price: Number(finalItem.price),
                    Tax_Rate: Number(finalItem.taxRate),
                    TotalPrice: Number(finalItem.price),
                    TotalPriceWithTax: Number(finalItem.price) + Number(finalItem.taxRate),
                    Customer_Number: userId,
                    Item_Number: finalItem.Item_Number,
                    Price_With_Tax: Number(finalItem.price) + Number(finalItem.taxRate),
                    isActive: true
                };
                const existingCartItem = await retailerCart_model_1.default.findOne({
                    where: {
                        Customer_Number: obj.Customer_Number,
                        Item_Number: obj.Item_Number,
                        isActive: true
                    }
                });
                if (existingCartItem) {
                    await existingCartItem.update({
                        Qty: existingCartItem.Qty + obj.Qty,
                        TotalPrice: Number(existingCartItem.TotalPrice) + Number(obj.TotalPrice),
                        TotalPriceWithTax: Number(existingCartItem.TotalPriceWithTax) + Number(obj.TotalPriceWithTax)
                    });
                    results.push(existingCartItem);
                }
                else {
                    const newCartItem = await retailerCart_model_1.default.create(obj);
                    results.push(newCartItem);
                }
            }
            return results; // All items processed
        }
    }
    async getNotificationList(userId) {
        const notificationList = await notification_model_1.Notifications.findAll({
            where: {
                userNumber: userId,
                isActive: true
            },
            order: [['createdAt', 'DESC']]
        });
        return notificationList;
    }
    async readAllNotification(userId) {
        await notification_model_1.Notifications.update({
            isRead: true
        }, {
            where: { userNumber: userId }
        });
    }
    async readNotification(notificationId) {
        await notification_model_1.Notifications.update({
            isRead: true
        }, {
            where: { id: notificationId }
        });
    }
    async deleteNotification(notificationId) {
        await notification_model_1.Notifications.update({
            isActive: false
        }, {
            where: { id: notificationId }
        });
    }
    async deleteAllNotification(userId) {
        await notification_model_1.Notifications.update({
            isActive: false
        }, {
            where: { userNumber: userId }
        });
    }
    async putFcmToken(deviceId, fcmToken) {
        await device_model_1.RetailerDevice.update({
            deviceToken: fcmToken
        }, {
            where: { id: deviceId }
        });
    }
    async getPdfOfOrderDetails(query, userId) {
        const { orderNumber, hasPrice = false, orientation = 'landscape' } = query;
        // First, get the order header to find customer number
        const orderHeader = await orderHeader_model_1.OrderHeader.findByPk(orderNumber);
        if (!orderHeader) {
            throw new Error('Order header not found');
        }
        // Get customer information using the customer number from order header
        const customerInfo = await customer_model_1.Customer.findByPk(userId, {
            attributes: [
                'C_Number',
                'C_Name',
                'C_CoName',
                'C_Address',
                'C_City',
                'C_State',
                'C_Zip',
                'C_Phone'
            ]
        });
        // Get warehouse/distributor information
        const warehouseInfo = await distributor_model_1.Distributor.findOne({
            attributes: [
                'D_Name',
                'D_Addr1',
                'D_City',
                'D_State',
                'D_Zip',
                'D_Phone',
                'D_Email'
            ]
        });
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
        });
        if (!orderDetails || orderDetails.length === 0) {
            throw new Error('Order details not found');
        }
        const rows = orderDetails.map((detail) => ({
            Description: detail.inventory?.Description || detail.ItemDescription || 'N/A',
            Pack: detail.Pack || detail.inventory?.Pack || 1,
            CaseCount: detail.CaseCount || detail.inventory?.CaseCount || 1,
            Quantity_Ordered: detail.Quantity_Ordered || 0,
            Item_Number: detail.Item_Number || detail.inventory?.Item_Number || 'N/A',
            Price: detail.Price || 0
        }));
        if (hasPrice) {
            // Generate HTML using renderOrderTableFromERP
            const html = (0, helper_1.renderOrderTableFromERP)(rows, {
                showMoney: true,
                getPrice: (row) => row.Price || 0
            }, orderNumber, customerInfo, warehouseInfo);
            // Generate PDF from HTML with specified orientation
            const pdfBuffer = await (0, helper_1.generatePDFFromHTML)(html, orientation);
            // Upload PDF to Azure
            const fileName = `order-${orderNumber}-${Date.now()}.pdf`;
            const uploadResult = await (0, azureUploader_1.uploadFileToAzure)(pdfBuffer, fileName, 'application/pdf', 'order-pdfs');
            if (!uploadResult.success) {
                throw new Error(`Failed to upload PDF to Azure: ${uploadResult.error}`);
            }
            return {
                success: true,
                data: {
                    pdfUrl: uploadResult.url,
                    fileName: uploadResult.fileName,
                    orderNumber,
                }
            };
        }
        else {
            const html = (0, helper_1.renderOrderTableFromERP)(rows, {
                showMoney: hasPrice,
                getPrice: (row) => row.Price || 0
            }, orderNumber, customerInfo, warehouseInfo);
            const pdfBuffer = await (0, helper_1.generatePDFFromHTML)(html, orientation);
            const fileName = `order-${orderNumber}-${Date.now()}.pdf`;
            const uploadResult = await (0, azureUploader_1.uploadFileToAzure)(pdfBuffer, fileName, 'application/pdf', 'order-pdfs');
            if (!uploadResult.success) {
                throw new Error(`Failed to upload PDF to Azure: ${uploadResult.error}`);
            }
            return {
                success: true,
                data: {
                    pdfUrl: uploadResult.url,
                    fileName: uploadResult.fileName,
                    orderNumber,
                }
            };
        }
    }
    async createSupportTicket(ticket, userId, file) {
        try {
            const [customer, distributor] = await Promise.all([
                customer_model_1.Customer.findByPk(userId, {
                    attributes: ['C_Email', 'C_Name', 'C_Number']
                }),
                distributor_model_1.Distributor.findOne()
            ]);
            if (file) {
                const uploaded = await (0, azureUploader_1.uploadFileToAzure)(file.buffer, file.originalname, file.mimetype, 'support-tickets');
                if (uploaded?.url) {
                    ticket.attachment = uploaded.url;
                }
            }
            const supportTicket = await supportTicket_model_1.SupportTicket.create({
                ...ticket,
                C_Number: userId
            });
            // Fire-and-forget email sending
            this.sendSupportTicketEmails(supportTicket, customer, distributor);
            return supportTicket;
        }
        catch (error) {
            console.error('Error creating support ticket:', error);
            throw new Error('Failed to create support ticket.');
        }
    }
    async getSupportTicket(userId, query) {
        let { page = 1, limit = 10 } = query;
        // Ensure values are numbers and positive
        page = Math.max(1, Number(page));
        limit = Math.max(1, Number(limit));
        const offset = (page - 1) * limit;
        const { count, rows } = await supportTicket_model_1.SupportTicket.findAndCountAll({
            where: { C_Number: userId },
            order: [['createdAt', 'DESC']],
            limit,
            offset
        });
        return {
            totalCount: count,
            page,
            limit,
            totalPages: Math.ceil(count / limit),
            data: rows
        };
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
    // RetailerProductCatalog CRUD methods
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
    async getRetailerProductCatalogById(id) {
        const catalog = await retailerProductCatalog_model_1.RetailerProductCatalog.findByPk(id);
        if (!catalog) {
            throw new AppError_1.AppError(constants_1.Manager.RETAILER_PRODUCT_CATALOG_NOT_FOUND, 404);
        }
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
    async deleteRetailerProductCatalog(id) {
        const catalog = await retailerProductCatalog_model_1.RetailerProductCatalog.findByPk(id);
        if (!catalog) {
            throw new AppError_1.AppError(constants_1.Manager.RETAILER_PRODUCT_CATALOG_NOT_FOUND, 404);
        }
        await catalog.destroy();
        return { message: "Retailer product catalog deleted successfully" };
    }
    async toggleRetailerProductCatalogStatus(id) {
        const catalog = await retailerProductCatalog_model_1.RetailerProductCatalog.findByPk(id);
        if (!catalog) {
            throw new AppError_1.AppError(constants_1.Manager.RETAILER_PRODUCT_CATALOG_NOT_FOUND, 404);
        }
        await catalog.update({ isActive: !catalog.isActive });
        return catalog;
    }
    async getLinks() {
        const links = await links_model_1.Link.findAll({ where: {
                status: true,
                isActive: true
            } });
        return links;
    }
    // story
    async getAllStory(query, req) {
        const whereCondition = {
            isActive: true,
            expiresAt: { [sequelize_1.Op.gt]: (0, moment_1.default)().toDate() }
        };
        const stories = await Story_model_1.Story.findAll({
            where: whereCondition,
            attributes: ['id', 'mediaUrl', 'mediaType', 'caption', 'expiresAt', 'isActive'],
            // include: [
            //   {
            //     model: StoryView,
            //     as: 'views',
            //     where: { viewerId: req.user.id },
            //     required: false,
            //     attributes: []
            //   }
            // ],
            order: [
                // [Sequelize.literal(`CASE WHEN "views"."id" IS NOT NULL THEN 1 ELSE 0 END`), 'ASC'],
                ['createdAt', 'DESC']
            ]
        });
        return {
            stories
        };
    }
    async viewStory(storyId, req) {
        const { id } = req.user;
        const story = await Story_model_1.Story.findByPk(storyId);
        if (!story) {
            throw new AppError_1.AppError(constants_1.Manager.STORY_NOT_FOUND, 404);
        }
        await storyView_model_1.StoryView.create({ storyId, viewerId: id, viewedAt: (0, moment_1.default)().toDate() });
        return story;
    }
}
exports.RetailerService = RetailerService;
