"use strict";
// seeds/warehouse.seed.ts
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedWarehouseSetting = seedWarehouseSetting;
exports.seedHomeSetting = seedHomeSetting;
const distributor_model_1 = require("../models/mmsql/distributor.model");
const homeSetting_model_1 = __importDefault(require("../models/postgres/homeSetting.model"));
const retailer_model_1 = require("../models/postgres/retailer.model");
const setting_model_1 = __importDefault(require("../models/postgres/setting.model"));
async function seedWarehouseSetting() {
    const existing = await setting_model_1.default.findOne();
    const findWareHouseData = await distributor_model_1.Distributor.findOne({});
    if (!existing) {
        await setting_model_1.default.create({
            salesRep: {
                showStock: true,
                allowOrderInventoryUnAvaible: true,
                viewAccountReceivable: true,
                showWithOutPrice: false,
            },
            itemGlobal: {
                InventoryThreshold: 10,
                maxOrderLimit: 100,
                MiniMumOrderAmount: 1,
            },
            retailer: {
                showStock: true,
                allowOrderInventoryUnAvaible: true,
                showWithOutPrice: false,
            },
            warehouseProfile: {
                cutOffTime: '17:00:00',
                storePickup: false,
                warehouseImage: "",
                email: findWareHouseData?.D_Email || '',
            },
        });
        await retailer_model_1.Retailer.update({
            maxOrderLimit: 3,
            minOrderAmount: 1,
        }, {
            where: {
                isActive: true
            }
        });
        console.log('✅ Seeded WarehouseSetting');
    }
    else {
        console.log('ℹ️ WarehouseSetting already exists, skipping seed');
    }
}
async function seedHomeSetting() {
    const existing = await homeSetting_model_1.default.findOne({});
    if (!existing) {
        await homeSetting_model_1.default.create({
            showMostSale: true,
            promotedItems: [],
            showAsPerCustomer: false,
            showCustomerHistory: false,
            showPromotedItems: false,
            maxPromotedItems: 0,
        });
    }
}
