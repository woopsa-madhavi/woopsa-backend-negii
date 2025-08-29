"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.startNotificationScheduler = startNotificationScheduler;
exports.stopNotificationScheduler = stopNotificationScheduler;
exports.getActiveScheduledNotifications = getActiveScheduledNotifications;
exports.getUserScheduledNotifications = getUserScheduledNotifications;
const node_cron_1 = __importDefault(require("node-cron"));
const notificationSchedular_model_1 = require("../models/postgres/notificationSchedular.model");
const device_model_1 = require("../models/postgres/device.model");
const sequelize_1 = require("sequelize");
const logger_1 = __importDefault(require("./logger"));
/**
 * Send notification to devices for given user IDs
 * @param userIds - Array of user IDs to send notifications to
 * @param title - Notification title
 * @param description - Notification description
 */
async function sendNotificationToUsers(userIds, title, description) {
    try {
        console.log('userIds', userIds);
        // Get device tokens for the specified users
        const devices = await device_model_1.RetailerDevice.findAll({
            where: {
                customerNumber: {
                    [sequelize_1.Op.in]: userIds
                },
                isActive: true,
                sessionActive: true,
                isAllow: true
            },
            attributes: ['deviceToken', 'customerNumber']
        });
        if (devices.length === 0) {
            logger_1.default.info(`No active devices found for users: ${userIds.join(', ')}`);
            return;
        }
        const deviceTokens = devices.map(device => device.deviceToken).filter(Boolean);
        // TODO: Implement actual notification sending logic
        // This is a placeholder - you can integrate with your preferred notification service
        // (Firebase FCM, OneSignal, etc.)
        logger_1.default.info(`Sending notification to ${deviceTokens.length} devices`);
        logger_1.default.info(`Title: ${title}`);
        logger_1.default.info(`Description: ${description}`);
        logger_1.default.info(`Device tokens: ${deviceTokens.join(', ')}`);
        // Example implementation (uncomment and modify as needed):
        /*
        for (const token of deviceTokens) {
          try {
            // await sendFCMNotification(token, title, description);
            // or use your preferred notification service
            logger.info(`Notification sent successfully to device: ${token}`);
          } catch (error) {
            logger.error(`Failed to send notification to device ${token}:`, error);
          }
        }
        */
    }
    catch (error) {
        logger_1.default.error('Error sending notifications to users:', error);
    }
}
/**
 * Check and process scheduled notifications
 * This function runs every minute via cron
 */
async function processScheduledNotifications() {
    try {
        const now = new Date();
        const currentDate = now.toISOString().split('T')[0]; // YYYY-MM-DD format
        const currentTime = now.toTimeString().split(' ')[0]; // HH:MM:SS format
        logger_1.default.info(`Checking scheduled notifications for ${currentDate} at ${currentTime}`);
        // Find notifications that are scheduled for the current date and time
        const scheduledNotifications = await notificationSchedular_model_1.NotificationScheduler.findAll({
            where: {
                date: currentDate,
                time: currentTime,
                isActive: true,
                isExpire: false
            }
        });
        if (scheduledNotifications.length === 0) {
            logger_1.default.info('No notifications scheduled for current time');
            return;
        }
        logger_1.default.info(`Found ${scheduledNotifications.length} notifications to process`);
        // Process each scheduled notification
        for (const notification of scheduledNotifications) {
            try {
                const notificationData = notification.toJSON();
                logger_1.default.info(`Processing notification ID: ${notificationData.id}`);
                // Send notification to users
                await sendNotificationToUsers(notificationData.userId, notificationData.title, notificationData.description);
                // Mark notification as expired
                await notification.update({
                    isExpire: true
                });
                logger_1.default.info(`Notification ID ${notificationData.id} processed and marked as expired`);
            }
            catch (error) {
                logger_1.default.error(`Error processing notification ID ${notification.id}:`, error);
            }
        }
    }
    catch (error) {
        logger_1.default.error('Error in processScheduledNotifications:', error);
    }
}
/**
 * Start the notification scheduler cron job
 * Runs every minute to check for scheduled notifications
 */
function startNotificationScheduler() {
    logger_1.default.info('Starting notification scheduler cron job...');
    logger_1.default.info('Notification scheduler cron job started successfully');
    // Schedule cron job to run every minute
    node_cron_1.default.schedule('* * * * *', async () => {
        try {
            await processScheduledNotifications();
        }
        catch (error) {
            logger_1.default.error('Error in notification scheduler cron job:', error);
        }
    }, {
        timezone: 'UTC'
    });
    logger_1.default.info('Notification scheduler cron job started successfully');
}
/**
 * Stop the notification scheduler cron job
 */
function stopNotificationScheduler() {
    logger_1.default.info('Stopping notification scheduler cron job...');
    // Note: In a real implementation, you might want to store the cron job reference
    // and use it to stop the job. For now, this is a placeholder.
    logger_1.default.info('Notification scheduler cron job stopped');
}
/**
 * Get all active scheduled notifications
 * @returns Promise<NotificationData[]>
 */
async function getActiveScheduledNotifications() {
    try {
        const notifications = await notificationSchedular_model_1.NotificationScheduler.findAll({
            where: {
                isActive: true,
                isExpire: false
            },
            order: [['date', 'ASC'], ['time', 'ASC']]
        });
        return notifications.map(notification => notification.toJSON());
    }
    catch (error) {
        logger_1.default.error('Error fetching active scheduled notifications:', error);
        throw error;
    }
}
/**
 * Get scheduled notifications for a specific user
 * @param userId - User ID to get notifications for
 * @returns Promise<NotificationData[]>
 */
async function getUserScheduledNotifications(userId) {
    try {
        const notifications = await notificationSchedular_model_1.NotificationScheduler.findAll({
            where: {
                userId: {
                    [sequelize_1.Op.contains]: [userId]
                },
                isActive: true,
                isExpire: false
            },
            order: [['date', 'ASC'], ['time', 'ASC']]
        });
        return notifications.map(notification => notification.toJSON());
    }
    catch (error) {
        logger_1.default.error(`Error fetching scheduled notifications for user ${userId}:`, error);
        throw error;
    }
}
