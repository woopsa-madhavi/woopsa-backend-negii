"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatTimeSpan = exports.calcPercentageTax = exports.round = exports.generateToken = exports.comparePassword = exports.hashPassword = void 0;
exports.getCoordinatesAsync = getCoordinatesAsync;
exports.convertMillisecondsToTimestamp = convertMillisecondsToTimestamp;
exports.getWeekdayValue = getWeekdayValue;
exports.generateOTP = generateOTP;
exports.generateForgotPasswordToken = generateForgotPasswordToken;
exports.generateRandomString = generateRandomString;
exports.getDiscount = getDiscount;
exports.getFirstValidPrice = getFirstValidPrice;
exports.getProductLimit = getProductLimit;
exports.getTaxRate = getTaxRate;
exports.getInventoryOnHand = getInventoryOnHand;
exports.checkRegisterCustomer = checkRegisterCustomer;
exports.getRegisterCustomer = getRegisterCustomer;
exports.getRegisterCustomerName = getRegisterCustomerName;
exports.hasDiscountedItem = hasDiscountedItem;
exports.checkTimeOut = checkTimeOut;
exports.getDiscountsForItemNumbers = getDiscountsForItemNumbers;
exports.getInventoryMap = getInventoryMap;
exports.getTaxRateMap = getTaxRateMap;
exports.renderOrderTableFromERP = renderOrderTableFromERP;
exports.generatePDFFromHTML = generatePDFFromHTML;
exports.getInventoryFullItemNumber = getInventoryFullItemNumber;
const bcrypt = __importStar(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const moment_1 = __importDefault(require("moment"));
const axios_1 = __importDefault(require("axios"));
const crypto_1 = __importDefault(require("crypto"));
const sequelize_1 = require("sequelize");
const customerPricing_model_1 = __importDefault(require("../models/mmsql/customerPricing.model"));
const customerAuthorization_model_1 = __importDefault(require("../models/mmsql/customerAuthorization.model"));
const inventory_model_1 = require("../models/mmsql/inventory.model");
const inventorySpecail_model_1 = __importDefault(require("../models/mmsql/inventorySpecail.model"));
const inventorySubClass_model_1 = __importDefault(require("../models/mmsql/inventorySubClass.model"));
const taxRatesOtp_model_1 = require("../models/mmsql/taxRatesOtp.model");
const inventoryStatus_model_1 = __importDefault(require("../models/mmsql/inventoryStatus.model"));
const retailer_model_1 = require("../models/postgres/retailer.model");
const customer_model_1 = require("../models/mmsql/customer.model");
const itemLimit_model_1 = require("../models/postgres/itemLimit.model");
const salesCategory_model_1 = __importDefault(require("../models/mmsql/salesCategory.model"));
const priceClass_mode_1 = __importDefault(require("../models/mmsql/priceClass.mode"));
const inventoryUpc_model_1 = require("../models/mmsql/inventoryUpc.model");
const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
};
exports.hashPassword = hashPassword;
const comparePassword = async (plainPassword, hashedPassword) => {
    return await bcrypt.compare(plainPassword, hashedPassword);
};
exports.comparePassword = comparePassword;
const generateToken = (payload) => {
    return jsonwebtoken_1.default.sign(payload, process.env.JWT_SECRET, {
        expiresIn: "1d",
    });
};
exports.generateToken = generateToken;
const round = (value, decimals = 2) => {
    return Number(Math.round(Number(value + "e" + decimals)) + "e-" + decimals);
};
exports.round = round;
const calcPercentageTax = (myOtherRate, myOtherOption, QB_PO_TAX_COSTALIAS, Pricing_ItemCost, InventoryItem) => {
    let otpTax = 0;
    if (myOtherOption === 2) {
        otpTax =
            QB_PO_TAX_COSTALIAS === 2
                ? (0, exports.round)(Pricing_ItemCost * myOtherRate)
                : (0, exports.round)(InventoryItem.NetCost * myOtherRate);
    }
    else if (myOtherOption === 3) {
        otpTax =
            QB_PO_TAX_COSTALIAS === 3
                ? (0, exports.round)(Pricing_ItemCost * myOtherRate)
                : (0, exports.round)(InventoryItem.BaseCost * myOtherRate);
    }
    else if (myOtherOption === 7) {
        otpTax =
            QB_PO_TAX_COSTALIAS === 7
                ? (0, exports.round)(Pricing_ItemCost * myOtherRate)
                : (0, exports.round)((InventoryItem.InvoiceCost || 0) * myOtherRate);
    }
    else {
        otpTax = (0, exports.round)(Pricing_ItemCost * myOtherRate);
    }
    return otpTax;
};
exports.calcPercentageTax = calcPercentageTax;
const formatTimeSpan = (milliseconds) => {
    const duration = moment_1.default.duration(milliseconds);
    const hours = Math.floor(duration.asHours());
    const minutes = duration.minutes();
    return `${hours}h ${minutes}m`;
};
exports.formatTimeSpan = formatTimeSpan;
async function getCoordinatesAsync(address, city, state, zipcode) {
    try {
        const apiKey = process.env.GOOGLE_MAP_API_KEY;
        const formattedAddress = `${address}, ${city}, ${state}, ${zipcode}`;
        const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(formattedAddress)}&key=${apiKey}`;
        const response = await axios_1.default.get(url);
        const data = response.data;
        if (data.status === 'OK') {
            const location = data.results[0].geometry.location;
            return {
                latitude: location.lat.toString(),
                longitude: location.lng.toString(),
            };
        }
        else {
            console.error('Google Maps API Error:', data.status);
            return { latitude: null, longitude: null };
        }
    }
    catch (error) {
        console.error('Axios Error:', error.message);
        return { latitude: null, longitude: null };
    }
}
function convertMillisecondsToTimestamp(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
function getWeekdayValue(dayName) {
    const days = {
        Sunday: 0,
        Monday: 1,
        Tuesday: 2,
        Wednesday: 3,
        Thursday: 4,
        Friday: 5,
        Saturday: 6,
    };
    return days[dayName] ?? 0;
}
function generateOTP() {
    return Math.floor(1000 + Math.random() * 9000).toString();
}
const getEffectivePrice = (discountRow) => {
    const level = discountRow.Price_Level;
    // If Price_Level is null or undefined, return Price1
    if (level == null) {
        return Number(discountRow.Price1);
    }
    const priceMap = {
        1: discountRow.Price1,
        2: discountRow.Price2,
        3: discountRow.Price3,
        4: discountRow.Price4,
        5: discountRow.Price5,
        6: discountRow.Price6,
    };
    const selectedPrice = priceMap[level];
    // If selected price is non-zero, use it; otherwise, fallback to Price1
    return (selectedPrice && Number(selectedPrice) !== 0)
        ? Number(selectedPrice)
        : Number(discountRow.Price1);
};
function generateForgotPasswordToken(length = 18) {
    return crypto_1.default.randomBytes(length).toString('hex'); // 64-character hex string by default
}
function generateRandomString(length = 10) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let result = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        result += chars[randomIndex];
    }
    return result;
}
function calculateItemPrice(findCustomerAuthorization, inventory) {
    const { Item_Option, Item_Value } = findCustomerAuthorization;
    const toFixed2 = (value) => parseFloat(value.toFixed(2));
    if (Item_Option === 0)
        return toFixed2(Item_Value);
    if (Item_Option >= 1 && Item_Option <= 6) {
        const price = inventory[`Price${Item_Option}`];
        return price != null ? toFixed2(price) : null;
    }
    switch (Item_Option) {
        case 7:
            return toFixed2((inventory.Price1 ?? 0) - Item_Value);
        case 8:
            return toFixed2(inventory.Retail1 ?? 0);
        case 10:
            return toFixed2((inventory.Price1 ?? 0) * (1 - (Item_Value / 100)));
        case 11:
            return toFixed2(inventory.BaseCost ?? 0);
        case 12:
            return toFixed2(inventory.NetCost ?? 0);
        case 13:
            return toFixed2((inventory.Price1 ?? 0) * (1 + (Item_Value / 100)));
        case 14:
            return toFixed2((inventory.Price1 ?? 0) + Item_Value);
        case 99:
            return null;
        default:
            return toFixed2(Item_Value);
    }
}
function calculateAdjustedPrice(priceAdjustment, inventory) {
    const { Price, Price_Adjustment, Price_Adj_Pct, Price_Level, } = priceAdjustment;
    const toFixed2 = (value) => parseFloat(value.toFixed(2));
    // 1. Return price directly if it's set
    if (Price !== 0)
        return toFixed2(Price);
    // 2. Determine basePrice based on Price_Level
    let basePrice = 0;
    if (Price_Level >= 1 && Price_Level <= 6) {
        basePrice = inventory[`Price${Price_Level}`] ?? 0;
    }
    else if (Price_Level === 8) {
        basePrice = inventory.NetCost ?? 0;
    }
    else if (Price_Level === 9) {
        basePrice = inventory.BaseCost ?? 0;
    }
    // 3. Apply adjustment
    if (!Price_Adj_Pct) {
        return toFixed2(basePrice + Price_Adjustment);
    }
    const adjValue = basePrice * (Price_Adjustment / 100);
    return toFixed2(basePrice + adjValue);
}
async function getDiscount(Item_Number, C_Number) {
    try {
        console.log(Item_Number, C_Number, "Item_Number, C_Number");
        // let discount: any = await GetDiscount.findAll({
        //   where: {
        //     Item_Number: Item_Number,
        //     [Op.and]: [
        //       { C_Number: C_Number },
        //       { Conract_Cust: C_Number }
        //     ]
        //   }
        // });
        // console.log(discount, "discount")
        // const lastDiscount = discount.length > 0 ? discount[discount.length - 1] : null;
        // console.log(lastDiscount, "lastDiscount")
        // discount = lastDiscount;
        // discount = null
        // // check with view 
        // if (discount) {
        //   console.log(discount, "discount->>>>>")
        //   discount = discount.dataValues
        //   let adjustedPrice = 0;
        //   let specailPrice = null;
        //   let hasSpecailPrice = false;
        //   let applyContractPrice = true;
        //   let finalPrice = 0;
        //   if (discount.hasApplyCommanPrice) {
        //     if (discount.Perpetual) {
        //       hasSpecailPrice = true;
        //       specailPrice = discount.CommanPrice;
        //     }
        //     else if (discount.Idj_Startdate && discount.Idj_Enddate) {
        //       const currentDate = new Date();
        //       currentDate.setHours(0, 0, 0, 0); // Normalize to date-only
        //       const startDate = new Date(discount.Idj_Startdate);
        //       startDate.setHours(0, 0, 0, 0);
        //       const endDate = new Date(discount.Idj_Enddate);
        //       endDate.setHours(0, 0, 0, 0);
        //       // Check if current date is between start date and end date (inclusive)
        //       if (currentDate >= startDate && currentDate <= endDate) {
        //         hasSpecailPrice = true;
        //         specailPrice = discount.CommanPrice;
        //       }
        //     }
        //   }
        //   if (discount.Contract_Option !== null) {
        //     if (discount.Contract_Values === "Price") {
        //       adjustedPrice = discount.Contract_Price
        //     }
        //     else if (discount.Contract_Values === "Price1") {
        //       const tempPrice = discount.Price1
        //       adjustedPrice = tempPrice;
        //     }
        //     else if (discount.Contract_Values === "Price2") {
        //       const tempPrice = discount.Price2
        //       adjustedPrice = tempPrice;
        //     }
        //     else if (discount.Contract_Values === "Price3") {
        //       const tempPrice = discount.Price3
        //       adjustedPrice = tempPrice;
        //     }
        //     else if (discount.Contract_Values === "Price4") {
        //       const tempPrice = discount.Price4
        //       adjustedPrice = tempPrice;
        //     }
        //     else if (discount.Contract_Values === "Price5") {
        //       const tempPrice = discount.Price5
        //       adjustedPrice = tempPrice;
        //     }
        //     else if (discount.Contract_Values === "Price6") {
        //       const tempPrice = discount.Price6
        //       adjustedPrice = tempPrice;
        //     }
        //     else if (discount.Contract_Values === "discount_from_price1_as_per_p1") {
        //       const tempPrice = discount.Price1 - (discount.Price1 * discount.Contract_Price / 100)
        //       adjustedPrice = tempPrice;
        //     }
        //     else if (discount.Contract_Values === "discount_from_price1_as_price1") {
        //       const tempPrice = discount.Price1 - discount.Contract_Price
        //       adjustedPrice = tempPrice;
        //     }
        //     else if (discount.Contract_Values === "cost_on_base") {
        //       const tempPrice = discount.Price1
        //       adjustedPrice = tempPrice;
        //     }
        //     else if (discount.Contract_Values === "net-cost") {
        //       const tempPrice = discount.Price1
        //       adjustedPrice = tempPrice;
        //     }
        //     else if (discount.Contract_Values === "add_on_to_per_price1") {
        //       const tempPrice = discount.Price1 + (discount.Price1 * discount.Contract_Price / 100)
        //       adjustedPrice = tempPrice;
        //     }
        //     else if (discount.Contract_Values === "add_on_to_price1") {
        //       const tempPrice = discount.Price1 + discount.Contract_Price;
        //       adjustedPrice = tempPrice;
        //     }
        //     else if (discount.Contract_Values === "retail_price") {
        //       const tempPrice = discount.Retail1 - discount.CommanAllowance;
        //       adjustedPrice = tempPrice;
        //     }
        //     else if (discount.Contract_Values === "not_for_sold") {
        //       return null;
        //     }
        //   }
        //   else {
        //     console.log('GOES ELSEE')
        //     if (discount.Adj_Price) {
        //       adjustedPrice = discount.Adj_Price
        //     }
        //     else if (discount.Price_Adjustment && !discount.Price_Adj_Pct) {
        //       let tempPrice = getEffectivePrice(discount);
        //       adjustedPrice = tempPrice + discount.Price_Adjustment;
        //     }
        //     else if (discount.Price_Adjustment && discount.Price_Adj_Pct) {
        //       let tempPrice = getEffectivePrice(discount);
        //       adjustedPrice = tempPrice + (tempPrice * discount.Price_Adjustment / 100);
        //     }
        //     else {
        //       adjustedPrice = getEffectivePrice(discount);
        //     }
        //   }
        //   if (hasSpecailPrice && specailPrice != null) {
        //     if (specailPrice < adjustedPrice) {
        //       applyContractPrice = false
        //       finalPrice = specailPrice;
        //     } else {
        //       finalPrice = adjustedPrice;
        //     }
        //   } else {
        //     finalPrice = adjustedPrice;
        //   }
        //   adjustedPrice = finalPrice;
        //   // discount 
        //   let discountPrice = 0;
        //   if (discount.Perpetual) {
        //     if (discount.CommanAllowanceType === '$') {
        //       discountPrice += discount.CommanAllowance;
        //     }
        //     else if (discount.CommanAllowanceType === '%') {
        //       discountPrice += adjustedPrice * discount.CommanAllowance / 100;
        //       return discountPrice;
        //     }
        //   }
        //   else if (discount.Idj_Startdate && discount.Idj_Enddate) {
        //     const currentDate = new Date();
        //     currentDate.setHours(0, 0, 0, 0); // Normalize to date-only
        //     const startDate = new Date(discount.Idj_Startdate);
        //     startDate.setHours(0, 0, 0, 0);
        //     const endDate = new Date(discount.Idj_Enddate);
        //     endDate.setHours(0, 0, 0, 0);
        //     // Check if current date is between start date and end date (inclusive)
        //     if (currentDate >= startDate && currentDate <= endDate) {
        //       if (discount.CommanAllowanceType === '$') {
        //         discountPrice += discount.CommanAllowance;
        //       } else if (discount.CommanAllowanceType === '%') {
        //         discountPrice += (adjustedPrice * discount.CommanAllowance) / 100;
        //         return discountPrice;
        //       }
        //     }
        //   }
        //   //subcalass discount
        //   if (applyContractPrice) {
        //     const currentDate = new Date();
        //     currentDate.setHours(0, 0, 0, 0); // Normalize to date-only
        //     const startDate = new Date(discount.Subclass_Startdate);
        //     startDate.setHours(0, 0, 0, 0);
        //     const endDate = new Date(discount.Subclass_Enddate);
        //     endDate.setHours(0, 0, 0, 0);
        //     if (discount.UnlimitedFlag) {
        //       discountPrice += discount.Sub_Discount;
        //     } else if (startDate <= currentDate && currentDate <= endDate) {
        //       discountPrice += discount.Sub_Discount;
        //     }
        //   }
        //   return adjustedPrice - discountPrice;
        // }
        //check with query
        console.log('GOES ELSE-->');
        let InventoryItem = await inventory_model_1.Inventory.findOne({
            where: {
                Item_Number: Item_Number
            }
        });
        InventoryItem = InventoryItem?.dataValues;
        let myFinalPrice = null;
        let hasCustomerAuthorization = false;
        let letSpecailPrice = null;
        let allowancePrice = 0;
        let allowancePriceType = '$';
        let productPrice = 0;
        let hasSpecailPriceApply = false;
        let discountPrice = 0;
        let findCustomerPricing = await customerPricing_model_1.default.findOne({
            where: {
                C_Number: C_Number,
                Price_Class: InventoryItem.Price_Class
            }
        });
        let findCustomerAuthorization = await customerAuthorization_model_1.default.findOne({
            where: {
                C_Number: C_Number,
                Item_Number: Item_Number
            }
        });
        findCustomerPricing = findCustomerPricing?.dataValues;
        findCustomerAuthorization = findCustomerAuthorization?.dataValues;
        console.log(findCustomerPricing, 'findCustomerPricing-->');
        // check is Customer has Authorization Price or not
        if (findCustomerAuthorization) {
            hasCustomerAuthorization = true;
            const price = calculateItemPrice(findCustomerAuthorization, InventoryItem);
            console.log('Price set in Customer Authorization', myFinalPrice);
            myFinalPrice = price;
        }
        // check is Customer has Pricing Price or not
        if (findCustomerPricing) {
            const price = calculateAdjustedPrice(findCustomerPricing, InventoryItem);
            console.log('Price set in Customer Pricing', price);
            myFinalPrice = price;
        }
        if (!findCustomerAuthorization && !findCustomerPricing) {
            console.log('GOES ELSE-->--->', InventoryItem.Price1);
            myFinalPrice = InventoryItem.Price1;
        }
        if (findCustomerAuthorization && findCustomerPricing) {
            hasCustomerAuthorization = true;
            const price = calculateItemPrice(findCustomerAuthorization, InventoryItem);
            console.log('Price set in Customer Authorization', myFinalPrice);
            myFinalPrice = price;
        }
        // check the subclass price
        let isInventorySubclass = await inventorySubClass_model_1.default.findOne({
            where: {
                Price_Subclass: InventoryItem.Price_Subclass,
            }
        });
        //check the special price
        const isInventorySpecials = await inventorySpecail_model_1.default.findOne({
            where: {
                Item_Number: Item_Number,
                Allowance: 0
            }
        });
        if (!findCustomerAuthorization && !findCustomerPricing) {
            console.log('GOES ELSE-->--->', InventoryItem.Price1);
            productPrice = InventoryItem.Price1;
        }
        if (isInventorySpecials) {
            let tempAllow = isInventorySpecials.dataValues;
            if (tempAllow.Perpetual) {
                letSpecailPrice = isInventorySpecials.dataValues.Price;
                allowancePrice = isInventorySpecials.dataValues.Allowance;
                allowancePriceType = isInventorySpecials.dataValues.AllowanceType;
            }
            if (tempAllow.Start_Date && tempAllow.End_Date) {
                const currentDate = new Date();
                currentDate.setHours(0, 0, 0, 0);
                const startDate = new Date(tempAllow.Start_Date);
                startDate.setHours(0, 0, 0, 0);
                const endDate = new Date(tempAllow.End_Date);
                endDate.setHours(0, 0, 0, 0);
                if (currentDate >= startDate && currentDate <= endDate) {
                    letSpecailPrice = isInventorySpecials.dataValues.Price;
                    allowancePrice = isInventorySpecials.dataValues.Allowance;
                    allowancePriceType = isInventorySpecials.dataValues.AllowanceType;
                }
            }
        }
        if (letSpecailPrice != null) {
            if (letSpecailPrice < myFinalPrice) {
                productPrice = letSpecailPrice;
                hasSpecailPriceApply = true;
            }
            else {
                console.log('ELSE-->', myFinalPrice);
                productPrice = myFinalPrice;
            }
        }
        if (!productPrice) {
            productPrice = myFinalPrice;
        }
        /// check Allowance
        let findAllowance = await inventorySpecail_model_1.default.findOne({
            where: {
                Item_Number: Item_Number,
                Allowance: {
                    [sequelize_1.Op.ne]: 0
                }
            }
        });
        findAllowance = findAllowance?.dataValues;
        console.log(findAllowance, 'findAllowance');
        if (!hasSpecailPriceApply) {
            if (findAllowance) {
                if (findAllowance.Perpetual) {
                    if (findAllowance.AllowanceType === '$') {
                        discountPrice += findAllowance.Allowance;
                    }
                    else if (findAllowance.AllowanceType === '%') {
                        discountPrice += productPrice * findAllowance.Allowance / 100;
                    }
                }
            }
            if (findAllowance) {
                if (findAllowance.Start_Date && findAllowance.End_Date) {
                    const currentDate = new Date();
                    currentDate.setHours(0, 0, 0, 0);
                    const startDate = new Date(findAllowance.Start_Date);
                    startDate.setHours(0, 0, 0, 0);
                    const endDate = new Date(findAllowance.End_Date);
                    endDate.setHours(0, 0, 0, 0);
                    // Check if current date is between start and end date (inclusive)
                    if (currentDate >= startDate && currentDate <= endDate) {
                        if (findAllowance.AllowanceType === '$') {
                            discountPrice += findAllowance.Allowance;
                        }
                        else if (findAllowance.AllowanceType === '%') {
                            discountPrice += (productPrice * findAllowance.Allowance) / 100;
                            return discountPrice;
                        }
                    }
                }
            }
        }
        isInventorySubclass = isInventorySubclass?.dataValues;
        console.log(hasSpecailPriceApply, 'hasSpecailPriceApply------->');
        // check subclass discount
        if (!hasSpecailPriceApply) {
            if (isInventorySubclass) {
                const currentDate = new Date();
                currentDate.setHours(0, 0, 0, 0); // Normalize to date-only
                const startDate = new Date(isInventorySubclass.Start_Date);
                startDate.setHours(0, 0, 0, 0);
                const endDate = new Date(isInventorySubclass.Cutoff_Date);
                endDate.setHours(0, 0, 0, 0);
                // Apply discount
                if (isInventorySubclass.UnlimitedFlag) {
                    discountPrice += isInventorySubclass.Discount;
                }
                else if (startDate <= currentDate && currentDate <= endDate) {
                    discountPrice += isInventorySubclass.Discount;
                }
            }
        }
        console.log(allowancePrice, 'allowancePrice');
        console.log(allowancePriceType, 'allowancePriceType');
        console.log(letSpecailPrice, 'myFinalPrice');
        console.log(productPrice, 'productPrice');
        console.log(myFinalPrice, 'myFinalPrice');
        console.log(letSpecailPrice, 'letSpecailPrice');
        console.log(hasSpecailPriceApply, 'hasSpecailPriceApply');
        console.log(discountPrice, 'discountPrice');
        // dicount 
        return productPrice - discountPrice;
    }
    catch (error) {
        console.log(error);
        return null;
    }
}
async function getFirstValidPrice(data) {
    for (let i = 1; i <= 12; i++) {
        const key = `Price${i}`;
        const value = data[key];
        if (value !== null && value !== undefined && value !== 0) {
            return value;
        }
    }
    return 0;
}
async function getProductLimit(Item_Number) {
    const itemLimit = await itemLimit_model_1.ItemLimit.findOne({
        where: {
            Item_Number: Item_Number
        }
    });
    return itemLimit?.dataValues?.QtyLimit || null;
}
async function getTaxRate(OTP_Number) {
    const taxRate = await taxRatesOtp_model_1.TaxRatesOTP.findOne({
        where: {
            OTP_Number: OTP_Number
        }
    });
    let value = taxRate?.dataValues?.OTP_Rate || 0;
    return value;
}
async function getInventoryOnHand(Item_Number) {
    const inventoryOnHand = await inventoryStatus_model_1.default.findOne({
        where: {
            Item_Number: Item_Number
        }
    });
    return inventoryOnHand?.dataValues?.Inventory_OnHand || null;
}
async function checkRegisterCustomer(id) {
    const customer = await retailer_model_1.Retailer.findOne({
        where: {
            Customer_Number: id
        },
    });
    return customer?.dataValues ? true : false;
}
async function getRegisterCustomer(id) {
    const customer = await customer_model_1.Customer.findOne({
        where: {
            C_Number: id
        }
    });
    return customer?.dataValues;
}
async function getRegisterCustomerName(id) {
    const customer = await customer_model_1.Customer.findOne({
        where: {
            C_Number: id
        },
        attributes: ['C_Name', 'C_Number']
    });
    return customer?.dataValues;
}
async function hasDiscountedItem(Item_Number, price_subclass) {
    // Check InventorySpecials first
    let special = await inventorySpecail_model_1.default.findOne({
        where: { Item_Number },
        raw: true,
    });
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (special) {
        special = special?.dataValues;
        console.log(special, 'special');
        if (special?.Perpetual) {
            return true;
        }
        const startDate = new Date(special?.Start_Date);
        const endDate = new Date(special?.End_Date);
        startDate.setHours(0, 0, 0, 0);
        endDate.setHours(0, 0, 0, 0);
        return today >= startDate && today <= endDate;
    }
    // If not in specials, check InventorySubclass
    let subclass = await inventorySubClass_model_1.default.findOne({
        where: { Price_Subclass: price_subclass },
        raw: true,
    });
    subclass = subclass?.dataValues;
    if (subclass) {
        if (subclass?.UnlimitedFlag) {
            return true;
        }
        const startDate = new Date(subclass?.Start_Date);
        const endDate = new Date(subclass?.Cutoff_Date);
        startDate.setHours(0, 0, 0, 0);
        endDate.setHours(0, 0, 0, 0);
        return today >= startDate && today <= endDate;
    }
    // Default: no discount
    return false;
}
function checkTimeOut(isTImeOut) {
    const currentTimeUTC = moment_1.default.utc();
    const isTimeOutMoment = moment_1.default.utc(isTImeOut, 'HH:mm:ss');
    return currentTimeUTC.isBefore(isTimeOutMoment);
}
async function getDiscountsForItemNumbers(itemNumbers, userId) {
    const map = {};
    await Promise.all(itemNumbers.map(async (item) => {
        const price = await getDiscount(item, userId);
        if (price)
            map[item] = price;
    }));
    return map;
}
async function getInventoryMap(itemNumbers) {
    const items = await inventoryStatus_model_1.default.findAll({
        where: { Item_Number: { [sequelize_1.Op.in]: itemNumbers } },
        attributes: ['Item_Number', 'Inventory_OnHand']
    });
    const map = {};
    items.forEach((i) => map[i.Item_Number] = i.Inventory_OnHand);
    return map;
}
async function getTaxRateMap(otpNumbers) {
    const map = {};
    await Promise.all(otpNumbers.map(async (otp) => {
        map[otp] = await getTaxRate(otp);
    }));
    return map;
}
/**
 * Renders an order table using your field names.
 * rows[i] must have: Description, Pack, CaseCount, Quantity_Ordered, Item_Number
 *
 * Optional: pass showMoney:true AND getPrice:(row)=>number to show Price/Total.
 */
function renderOrderTableFromERP(rows, opts = {}, orderNumber, customerInfo, warehouseInfo) {
    const { showMoney = false, getPrice = null, // (row) => number | null
    headerBg = '#3c7795', headerColor = '#ffffff' } = opts;
    const esc = (s) => String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    const money = (n) => (typeof n === 'number' && isFinite(n)) ? `$${n.toFixed(2)}` : '';
    // Get current date
    const currentDate = new Date();
    const month = currentDate.toLocaleString('default', { month: 'long' });
    const day = currentDate.getDate();
    const year = currentDate.getFullYear();
    const todayDate = `${month} ${day} ${year}`;
    const head = `
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Price Quote - Order ${orderNumber}</title>
<style>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    background-color: #ffffff;
    color: #333333;
    line-height: 1.4;
    padding: 15px;
    padding-bottom: 80px;
    font-size: 12px;
  }
  

  
  .header-section {
    display: flex;
    justify-content: space-between;
    margin-bottom: 20px;
    padding-bottom: 15px;
    border-bottom: 2px solid #3c7795;
  }
  
  .customer-info {
    flex: 1;
    text-align: left;
  }
  
  .customer-info div {
    margin-bottom: 3px;
    font-size: 11px;
    line-height: 1.2;
  }
  
  .customer-info .label {
    font-weight: bold;
    color: #3c7795;
  }
  
  .center-title {
    flex: 1;
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  
  .center-title h1 {
    font-size: 24px;
    font-weight: bold;
    color: #3c7795;
    margin: 0;
  }
  
  .warehouse-info {
    flex: 1;
    text-align: right;
    word-wrap: break-word;
    overflow-wrap: break-word;
  }
  
  .warehouse-info div {
    margin-bottom: 3px;
    font-size: 11px;
    line-height: 1.2;
    word-break: break-word;
  }
  
  .warehouse-info .label {
    font-weight: bold;
    color: #3c7795;
  }
  
  .order-table {
    width: 100%;
    border-collapse: collapse;
    background-color: #ffffff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    font-size: 11px;
  }
  
  .order-table thead th {
    background-color: #3c7795;
    color: #ffffff;
    font-weight: 600;
    font-size: 11px;
    text-align: left;
    padding: 10px 8px;
    border: none;
  }
  
  .order-table tbody td {
    padding: 10px 8px;
    border-top: 1px solid #e6eef2;
    font-size: 11px;
    vertical-align: top;
  }
  
  .order-table tbody tr:hover {
    background-color: #f8f9fa;
  }
  
  .product-info {
    display: flex;
    align-items: flex-start;
    gap: 8px;
  }
  
  .product-icon {
    width: 18px;
    height: 18px;
    background-color: #f0f0f0;
    border-radius: 3px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    color: #666;
    flex-shrink: 0;
  }
  
  .product-details {
    flex: 1;
  }
  
  .product-name {
    font-weight: 500;
    color: #333333;
    margin-bottom: 2px;
    line-height: 1.2;
    font-size: 11px;
  }
  
  .product-meta {
    font-size: 10px;
    color: #6b7280;
    line-height: 1.1;
  }
  
  .item-number {
    font-family: 'Courier New', monospace;
    color: #333333;
    font-size: 11px;
  }
  
  .quantity {
    text-align: center;
    font-weight: 500;
    color: #333333;
    font-size: 11px;
  }
  
  .price, .subtotal, .total-price {
    text-align: right;
    font-family: 'Courier New', monospace;
    color: #333333;
    white-space: nowrap;
    font-size: 11px;
  }
  
  .currency {
    color: #666666;
  }
  
  .order-summary {
    margin-top: 20px;
    padding: 15px;
    background-color: #f8f9fa;
    border-radius: 6px;
    border-left: 3px solid #3c7795;
    font-size: 11px;
  }
  
  .summary-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 6px;
  }
  
  .summary-item {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  
  .summary-label {
    font-weight: 500;
    color: #333333;
  }
  
  .summary-value {
    font-weight: 600;
    color: #3c7795;
  }
  
  .total-row {
    border-top: 1px solid #e6eef2;
    padding-top: 8px;
    margin-top: 8px;
    font-size: 12px;
  }
  
  .notes-section {
    position: fixed;
    bottom: 20px;
    left: 20px;
    right: 20px;
    background-color: #fff3cd;
    border: 1px solid #ffeaa7;
    border-radius: 4px;
    padding: 10px;
    font-size: 10px;
    color: #856404;
    text-align: center;
    font-style: italic;
    z-index: 1000;
  }
  
  @page {
    margin: 20mm;
  }
  
  /* Hide notes on all pages except the last one */
  @page :not(:last) {
    margin-bottom: 20mm;
  }
  
  @page :not(:last) .notes-section {
    display: none;
  }
  
  @page :last {
    margin-bottom: 40mm;
  }
</style>
</head>
<body>
  <div class="header-section">
    <div class="customer-info">
      <div><span class="label">Account:</span> ${customerInfo?.C_Number || 'N/A'}</div>
      <div><span class="label">Customer:</span> ${customerInfo?.C_Name || 'N/A'}</div>
      <div>${customerInfo?.C_CoName || ''}</div>
      <div>${customerInfo?.C_Address || ''}</div>
      <div>${customerInfo?.C_City || ''}, ${customerInfo?.C_State || ''} ${customerInfo?.C_Zip || ''}</div>
      <div>${customerInfo?.C_Phone || ''}</div>
    </div>
    
    <div class="center-title">
      <h1>PRICE QUOTE</h1>
    </div>
    
    <div class="warehouse-info">
      <div><span class="label"> Date:</span> ${todayDate}</div>
      <div><span class="label">Order Number:</span> ${orderNumber}</div>
      <div class="label">${warehouseInfo?.D_Name || 'N/A'}</div>
      <div  class="label">${warehouseInfo?.D_Addr1 || ''}</div>
      <div class="label">${warehouseInfo?.D_City || ''}, ${warehouseInfo?.D_State || ''} ${warehouseInfo?.D_Zip || ''}</div>
      <div class="label">${warehouseInfo?.D_Phone || ''}</div>
      <div class="label">${warehouseInfo?.D_Email || ''}</div>
    </div>
  </div>
  
  <table class="order-table">
    <thead>
      <tr>
        <th>Products</th>
        <th>Item Number</th>
        <th>Qty</th>
        ${showMoney ? '<th>Price</th><th>Total Price</th>' : ''}
      </tr>
    </thead>
    <tbody>
`;
    const body = rows.map((row) => {
        const name = row.Description;
        const pack = row.Pack;
        const caseQty = row.CaseCount;
        const qty = row.Quantity_Ordered;
        const itemNo = row.Item_Number;
        let priceCell = '', subtotalCell = '', totalPriceCell = '';
        if (showMoney && typeof getPrice === 'function') {
            const unitPrice = getPrice(row);
            const subtotal = (typeof unitPrice === 'number' && typeof qty === 'number')
                ? unitPrice * qty
                : null;
            priceCell = `<td class="">${money(unitPrice)}</td>`;
            totalPriceCell = `<td class="">${money(subtotal)}</td>`;
        }
        // Get first letter of product name for icon
        return `
    <tr>
      <td>
        <div class="product-info">
         
          <div class="product-details">
            <div class="product-name">${esc(name)}</div>
            <div class="product-meta">Pack: ${esc(pack)} &nbsp; Case: ${esc(caseQty)} &nbsp; Size: EACH</div>
          </div>
        </div>
      </td>
      <td class="item-number">${esc(itemNo)}</td>
      <td class="quantity">${esc(qty)}</td>
      ${showMoney ? priceCell + subtotalCell + totalPriceCell : ''}
    </tr>`;
    }).join('\n');
    // Calculate totals for summary
    let totalItems = 0;
    let totalQuantity = 0;
    let totalAmount = 0;
    if (showMoney && typeof getPrice === 'function') {
        rows.forEach((row) => {
            totalItems++;
            totalQuantity += row.Quantity_Ordered || 0;
            const unitPrice = getPrice(row);
            const subtotal = (typeof unitPrice === 'number' && typeof row.Quantity_Ordered === 'number')
                ? unitPrice * row.Quantity_Ordered
                : 0;
            totalAmount += subtotal;
        });
    }
    else {
        rows.forEach((row) => {
            totalItems++;
            totalQuantity += row.Quantity_Ordered || 0;
        });
    }
    const tail = `
    </tbody>
  </table>
  
  ${showMoney ? `
  <div class="order-summary">
    <div class="summary-row">
      <div class="summary-item">
        <span class="summary-label">Total Items:</span>
        <span class="summary-value">${totalItems}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Total Quantity:</span>
        <span class="summary-value">${totalQuantity}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Total Amount:</span>
        <span class="summary-value">${money(totalAmount)}</span>
      </div>
    </div>
  </div>
  ` : `
  <div class="order-summary">
    <div class="summary-row">
      <div class="summary-item">
        <span class="summary-label">Total Items:</span>
        <span class="summary-value">${totalItems}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Total Quantity:</span>
        <span class="summary-value">${totalQuantity}</span>
      </div>
    </div>
  </div>
  `}
  
 
</body>
</html>`;
    return head + body + tail;
}
async function generatePDFFromHTML(html, orientation = 'portrait') {
    const puppeteer = require('puppeteer');
    return new Promise(async (resolve, reject) => {
        let browser;
        try {
            // Launch browser
            browser = await puppeteer.launch({
                headless: true,
                args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
            });
            // Create new page
            const page = await browser.newPage();
            // Set content and wait for it to load
            await page.setContent(html, { waitUntil: 'networkidle0' });
            // Generate PDF with proper settings
            const pdfBuffer = await page.pdf({
                format: 'A4',
                printBackground: true,
                landscape: orientation === 'landscape',
                margin: {
                    top: '25mm',
                    right: '20mm',
                    bottom: '30mm',
                    left: '20mm'
                },
                displayHeaderFooter: true,
                headerTemplate: '<div style="font-size: 10px; text-align: right; width: 100%; padding-right: 20px; color: #666;">Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>',
                footerTemplate: '<div style="background:#aad8ef; color:#3c7795; font-size:10px; text-align:center; padding:10px 16px; width:100%;">Notes: Pricing valid through the "Valid Until" date. Quantities, specifications, and availability subject to change. Please confirm before ordering.</div>'
            });
            await browser.close();
            resolve(pdfBuffer);
        }
        catch (error) {
            if (browser) {
                await browser.close();
            }
            reject(error);
        }
    });
}
async function getInventoryFullItemNumber(itemNumber, customerId, search) {
    const whereClause = {
        Item_Number: itemNumber,
    };
    if (search) {
        whereClause[sequelize_1.Op.or] = [
            { Item_Number: { [sequelize_1.Op.like]: `%${search}%` } },
            { Description: { [sequelize_1.Op.like]: `%${search}%` } },
            { ALT_Description2: { [sequelize_1.Op.like]: `%${search}%` } },
        ];
    }
    const inventory = await inventory_model_1.Inventory.findOne({
        where: whereClause,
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
            'OTP_Number',
            'Sales_Category',
            'Price_Class',
            'Price_Subclass',
        ],
        include: [
            {
                model: salesCategory_model_1.default,
                as: 'SalesCategory',
                attributes: ['Category_Desc'],
                required: false,
            },
            {
                model: priceClass_mode_1.default,
                as: 'PriceClass',
                attributes: ['Class_Desc'],
                required: false,
            },
            {
                model: inventoryUpc_model_1.InventoryUPC,
                as: 'UPCList',
                attributes: ['UPC_Number'],
                where: {
                    Status: 0,
                },
                required: false,
            },
        ],
    });
    return inventory?.dataValues || null;
}
