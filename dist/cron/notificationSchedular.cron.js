"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUpcomingNotifications = void 0;
const moment_1 = __importDefault(require("moment"));
const sequelize_1 = require("sequelize");
const notificationSchedular_model_1 = require("../models/postgres/notificationSchedular.model");
const device_model_1 = require("../models/postgres/device.model");
const sentNotification_1 = require("../utils/sentNotification");
const getUpcomingNotifications = async () => {
    const now = (0, moment_1.default)();
    const today = now.format('YYYY-MM-DD'); // current date
    const currentTime = now.format('HH:mm:ss'); // current time
    const fiveMinutesLater = now.add(5, 'minutes').format('HH:mm:ss'); // current + 5 minutes
    try {
        const notifications = await notificationSchedular_model_1.NotificationScheduler.findAll({
            where: {
                date: today,
                isActive: true,
                isExpire: false,
                time: {
                    [sequelize_1.Op.between]: [currentTime, fiveMinutesLater],
                },
            },
            raw: true,
        });
        console.log(`Found ${notifications.length} notifications to send:`, notifications);
        for (const notification of notifications) {
            await sendNotification(notification);
        }
        return notifications;
    }
    catch (error) {
        console.error('Error fetching upcoming notifications:', error);
        return [];
    }
};
exports.getUpcomingNotifications = getUpcomingNotifications;
async function sendNotification(notification) {
    try {
        // Get device tokens for all users in the notification
        const deviceTokens = [];
        for (const userId of notification.userId) {
            const userTokens = await device_model_1.RetailerDevice.findAll({
                where: {
                    customerNumber: userId,
                    isActive: true,
                    isAllow: true
                },
                attributes: ['deviceToken']
            });
            // Filter out empty or null device tokens
            const tokens = userTokens
                .map(device => device.deviceToken)
                .filter(token => token && token.trim() !== '');
            deviceTokens.push(...tokens);
        }
        if (deviceTokens.length === 0) {
            console.log(`No active device tokens found for users: ${notification.userId.join(', ')}`);
            return;
        }
        await (0, sentNotification_1.sendMultiFCMNotification)({
            tokens: deviceTokens,
            title: notification.title,
            body: notification.description,
        });
        // Mark as expired after sending
        await notificationSchedular_model_1.NotificationScheduler.update({ isExpire: true }, { where: { id: notification.id } });
        console.log(`✅ Marked schedule ${notification.id} as expired`);
    }
    catch (error) {
        console.error(`❌ Error sending notification for schedule ${notification.id}:`, error);
    }
}
