"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyAssociations = applyAssociations;
const customer_model_1 = require("./customer.model");
const customerRoutes_model_1 = require("./customerRoutes.model");
const inventory_model_1 = require("./inventory.model");
const inventoryUpc_model_1 = require("./inventoryUpc.model");
const salesrep_model_1 = require("./salesrep.model");
const salesCategory_model_1 = require("./salesCategory.model");
const priceClass_model_1 = require("./priceClass.model");
const custReceivables_model_1 = require("./custReceivables.model");
const arDefinitions_model_1 = require("./arDefinitions.model");
const arDeposits_model_1 = require("./arDeposits.model");
const arDetails_model_1 = require("./arDetails.model");
const orderDetail_model_1 = require("./orderDetail.model");
const orderHeader_model_1 = require("./orderHeader.model");
const inventorySpecail_model_1 = __importDefault(require("./inventorySpecail.model"));
const taxRatesOtp_model_1 = require("./taxRatesOtp.model");
const inventoryStatus_model_1 = __importDefault(require("./inventoryStatus.model"));
const invoiceTerm_model_1 = require("./invoiceTerm.model");
function applyAssociations() {
    customer_model_1.Customer.belongsTo(salesrep_model_1.SalesRep, {
        foreignKey: 'C_Salesman',
        as: 'salesRep',
    });
    customerRoutes_model_1.CustomerRoute.belongsTo(customer_model_1.Customer, { foreignKey: 'C_Number', as: 'Customer' });
    customer_model_1.Customer.hasMany(customerRoutes_model_1.CustomerRoute, {
        foreignKey: 'C_Number',
        as: 'Routes',
    });
    inventoryUpc_model_1.InventoryUPC.belongsTo(inventory_model_1.Inventory, {
        foreignKey: 'Item_Number',
        as: 'Inventory',
    });
    inventory_model_1.Inventory.hasMany(inventoryUpc_model_1.InventoryUPC, {
        foreignKey: 'Item_Number',
        as: 'UPCList',
    });
    inventory_model_1.Inventory.belongsTo(salesCategory_model_1.SalesCategory, {
        foreignKey: 'Sales_Category',
        as: 'SalesCategory',
    });
    inventory_model_1.Inventory.belongsTo(priceClass_model_1.PriceClass, {
        foreignKey: 'Price_Class',
        as: 'PriceClass', // 👈 Must match your query
    });
    priceClass_model_1.PriceClass.hasMany(inventory_model_1.Inventory, {
        foreignKey: 'Price_Class',
        as: 'Inventories', // 👈 not used in query, just required
    });
    custReceivables_model_1.CustReceivables.belongsTo(customer_model_1.Customer, { foreignKey: 'C_Number', as: 'customer' });
    custReceivables_model_1.CustReceivables.belongsTo(arDefinitions_model_1.ARDefinitions, {
        foreignKey: 'AR_SubType',
        targetKey: 'AR_SubType',
        as: 'arDefinition',
        constraints: false,
    });
    custReceivables_model_1.CustReceivables.belongsTo(arDeposits_model_1.ARDeposits, {
        foreignKey: 'Deposit_ID',
        targetKey: 'Deposit_ID',
        as: 'deposit',
        constraints: false,
    });
    custReceivables_model_1.CustReceivables.hasMany(arDetails_model_1.ARDetails, {
        foreignKey: 'P_Number_AppliedFrom',
        sourceKey: 'P_Number',
        as: 'details', // Used in Credits tab
        constraints: false,
    });
    arDetails_model_1.ARDetails.belongsTo(custReceivables_model_1.CustReceivables, {
        foreignKey: 'P_Number_AppliedFrom',
        targetKey: 'P_Number',
        as: 'creditTransaction',
        constraints: false,
    });
    // --- FIX APPLIED HERE ---
    // Changed sourceKey and targetKey to 'P_Number' which is likely the primary key
    // for CustReceivables, ensuring a valid join.
    custReceivables_model_1.CustReceivables.hasMany(arDetails_model_1.ARDetails, {
        foreignKey: 'P_Number_AppliedTo',
        sourceKey: 'P_Number', // Changed from 'Invoice_Number'
        as: 'appliedDetails',
        constraints: false,
    });
    arDetails_model_1.ARDetails.belongsTo(custReceivables_model_1.CustReceivables, {
        foreignKey: 'P_Number_AppliedTo',
        targetKey: 'P_Number', // Changed from 'Invoice_Number'
        as: 'invoiceTransaction',
        constraints: false,
    });
    // --- END FIX ---
    // OrderDetail belongs to Inventory
    orderDetail_model_1.OrderDetail.belongsTo(inventory_model_1.Inventory, {
        foreignKey: 'Item_Number',
        as: 'inventory',
    });
    customer_model_1.Customer.belongsTo(invoiceTerm_model_1.Terms, {
        foreignKey: 'TermsCode',
        as: 'terms',
    });
    invoiceTerm_model_1.Terms.hasMany(customer_model_1.Customer, {
        foreignKey: 'TermsCode',
        as: 'customers',
    });
    // Inventory has many OrderDetails
    inventory_model_1.Inventory.hasMany(orderDetail_model_1.OrderDetail, {
        foreignKey: 'Item_Number',
        as: 'orderDetails',
    });
    orderHeader_model_1.OrderHeader.belongsTo(customer_model_1.Customer, {
        foreignKey: 'C_Number',
        as: 'customer',
    });
    customer_model_1.Customer.hasMany(orderHeader_model_1.OrderHeader, {
        foreignKey: 'C_Number',
        as: 'orderHeaders',
    });
    // OrderDetail belongs to OrderHeader (one-to-many relationship)
    orderDetail_model_1.OrderDetail.belongsTo(orderHeader_model_1.OrderHeader, {
        foreignKey: 'Order_Number',
        targetKey: 'Order_Number',
        as: 'orderHeader',
    });
    // OrderHeader has many OrderDetails
    orderHeader_model_1.OrderHeader.hasMany(orderDetail_model_1.OrderDetail, {
        foreignKey: 'Order_Number',
        sourceKey: 'Order_Number',
        as: 'orderDetails',
    });
    inventorySpecail_model_1.default.belongsTo(inventory_model_1.Inventory, {
        foreignKey: 'Item_Number',
        as: 'inventory',
    });
    inventory_model_1.Inventory.hasMany(inventorySpecail_model_1.default, {
        foreignKey: 'Item_Number',
        as: 'inventorySpecials',
    });
    // In TaxRatesOTP model (many side)
    // TaxRatesOTP.belongsTo(Inventory, {
    //   foreignKey: 'OTP_Number', // this field must exist in TaxRatesOTP
    //   targetKey: 'OTP_Number',  // ensure this matches the field in Inventory
    //   as: 'inventory',
    // });
    // In Inventory model (one side)
    inventory_model_1.Inventory.hasMany(taxRatesOtp_model_1.TaxRatesOTP, {
        foreignKey: 'OTP_Number',
        sourceKey: 'OTP_Number', // this field must exist in Inventory
        as: 'taxRatesOTP',
    });
    inventoryStatus_model_1.default.belongsTo(inventory_model_1.Inventory, {
        foreignKey: 'Item_Number',
        as: 'inventory',
    });
    inventory_model_1.Inventory.hasMany(inventoryStatus_model_1.default, {
        foreignKey: 'Item_Number',
        as: 'inventoryStatus',
    });
}
