"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.startCronJobs = void 0;
const node_cron_1 = __importDefault(require("node-cron"));
const retailer_cron_1 = require("./retailer.cron");
const notificationSchedular_cron_1 = require("./notificationSchedular.cron");
// cron.ts
const startCronJobs = () => {
    console.log('Cron started');
    // Start retailer bulk update cron job (runs daily at 00:30 UTC)
    node_cron_1.default.schedule('30 0 * * *', async () => {
        try {
            console.log('[Cron] Starting retailer bulk update...');
            await (0, retailer_cron_1.bulkUpdateRetailers)();
            await (0, retailer_cron_1.updateRetailerOrderDate)();
            console.log('[Cron] Retailer update completed.');
        }
        catch (error) {
            console.error('[Cron] Error during retailer update:', error);
        }
    }, {
        timezone: 'UTC'
    });
    node_cron_1.default.schedule('*/5 * * * *', async () => {
        try {
            console.log('[Cron] Starting notification scheduler...');
            await (0, notificationSchedular_cron_1.getUpcomingNotifications)();
            console.log('[Cron] Notification scheduler completed.');
        }
        catch (error) {
            console.error('[Cron] Error during notification scheduler:', error);
        }
    });
};
exports.startCronJobs = startCronJobs;
