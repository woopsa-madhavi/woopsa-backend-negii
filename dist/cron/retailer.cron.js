"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateRetailerOrderDate = exports.bulkUpdateRetailers = void 0;
const sequelize_1 = require("sequelize");
const device_model_1 = require("../models/postgres/device.model");
const notification_model_1 = require("../models/postgres/notification.model");
const retailer_model_1 = require("../models/postgres/retailer.model");
const helper_1 = require("../utils/helper");
const moment_1 = __importDefault(require("moment"));
const sentNotification_1 = require("../utils/sentNotification");
const getDayFromNumber = (dayNumber) => {
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return daysOfWeek[dayNumber] || '';
};
const bulkUpdateRetailers = async () => {
    return await retailer_model_1.Retailer.update({
        todayOrderCount: 0
    }, {
        where: {
            isActive: true
        }
    });
};
exports.bulkUpdateRetailers = bulkUpdateRetailers;
const updateRetailerOrderDate = async () => {
    const matchedCustomers = [];
    let retailers = await retailer_model_1.Retailer.findAll({
        where: {
            isActive: true,
        },
        attributes: ['Customer_Number'],
    });
    const currentDay = (0, moment_1.default)().format('dddd'); // e.g., "Wednesday"
    for (const retailer of retailers) {
        const isRegisterCustomer = await (0, helper_1.getRegisterCustomer)(retailer.Customer_Number);
        if (isRegisterCustomer) {
            const dayName = getDayFromNumber(isRegisterCustomer.C_OrderDaySequence);
            if (dayName === currentDay) {
                matchedCustomers.push({
                    customerNumber: retailer.Customer_Number,
                    dayName,
                });
            }
        }
    }
    console.log(matchedCustomers, '✅ Matched Customers for today');
    if (matchedCustomers.length > 0) {
        const notifications = matchedCustomers.map(({ customerNumber, dayName }) => ({
            userNumber: customerNumber,
            title: 'Order Day',
            description: `It's ${dayName}! Get ready for your weekly order delivery`,
            isRead: false,
        }));
        console.log(notifications, '📝 Notifications to be inserted');
        try {
            await notification_model_1.Notifications.bulkCreate(notifications);
            console.log('✅ Notifications inserted successfully.');
        }
        catch (error) {
            console.error('❌ Error inserting notifications:', error);
        }
        // Send notifications
        const notificationPromises = matchedCustomers.map(({ customerNumber, dayName }) => sendNotification(customerNumber, dayName));
        const notificationResults = await Promise.allSettled(notificationPromises);
        notificationResults.forEach((result, index) => {
            const customer = matchedCustomers[index];
            if (result.status === 'rejected') {
                console.error(`❌ Notification for user ${customer.customerNumber} failed:`, result.reason);
            }
            else {
                console.log(`📩 Notification for user ${customer.customerNumber} sent successfully.`);
            }
        });
    }
    else {
        console.log('ℹ️ No matched customers for today.');
    }
};
exports.updateRetailerOrderDate = updateRetailerOrderDate;
async function sendNotification(customerNumber, dayName) {
    try {
        const userTokens = await device_model_1.RetailerDevice.findAll({
            where: {
                customerNumber,
                deviceToken: {
                    [sequelize_1.Op.not]: '',
                },
            },
        });
        const validTokens = userTokens
            .map((device) => device.deviceToken)
            .filter((token) => token && token.trim() !== '');
        console.log(validTokens, ` Valid tokens for user ${customerNumber}`);
        if (validTokens.length > 0) {
            await (0, sentNotification_1.sendMultiFCMNotification)({
                tokens: validTokens,
                title: 'Order Day',
                body: `It's ${dayName}! Get ready for your weekly order delivery`,
            });
        }
        else {
            console.log(`⚠️ No valid tokens for user ${customerNumber}`);
        }
    }
    catch (error) {
        console.error(`❌ Error sending notification to user ${customerNumber}:`, error);
    }
}
