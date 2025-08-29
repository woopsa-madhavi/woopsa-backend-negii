"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const routes_1 = __importDefault(require("./routes"));
const error_middleware_1 = require("./middlewares/error.middleware");
const errorHandler_1 = require("./utils/errorHandler");
const mmsql_1 = require("./models/mmsql"); // ✅ MSSQL Sequelize instance
const db_1 = require("./db");
const postgres_1 = require("./models/postgres");
const dotenv_1 = __importDefault(require("dotenv"));
const cors_1 = __importDefault(require("cors"));
const wareHouseSetting_seeder_1 = require("./seeder/wareHouseSetting.seeder");
const cron_1 = require("./cron"); // adjust path if needed
const sentNotification_1 = require("./utils/sentNotification");
const notification_model_1 = require("./models/postgres/notification.model");
const helper_1 = require("./utils/helper");
(0, cron_1.startCronJobs)();
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
app.use(express_1.default.json());
app.use((0, cors_1.default)());
app.get('/', (req, res) => {
    res.send('Hello TypeScript with Node.js!');
});
app.use('/api', routes_1.default);
app.get('/testPrice', (async (req, res) => {
    const data = await (0, helper_1.getDiscount)(1016, 11187);
    res.json({ data });
}));
app.get('/test', (async (req, res) => {
    console.log(req.query);
    let tooken = 'eiD_KkWbAmpF2Mx1bvX-mc:APA91bFB-rtOw3wyGpJRVZyi8HzPNa8wuONna2_ylPH8_P7qAH7kt8-Et305XTpwhkCuPmtZ7bAVLyKbJm1WR-Y9AYLUAbbL0S42EWfTXp37Pzbz5-HRhWI';
    let customerId = 11187;
    // ios
    //  let tooken = 'fs7x7eVQVFfwJHqmMzlVbB:APA91bHeqcm8cfm72CYhdxdRrxWoP5irIiX8QgnRRbrFVFkECtP4Nb8xz_40yGwidrpOms__jwQJGVp86EI40i-dN6fX1wVJG4HIj2LYGpxVgRm5ITPsjRk'
    //web
    // let tooken = 'fFUfJtIPRa64LCQYVjwmIj:APA91bEIca8aPKXeUK9JDJN7DN_Ka3xm9w804TQa5dtDn8g5WK9hzoJqAKIDzU7QrgbMWIin2Z0JjQUgSrJC0hbdZ3f-q4_kFemzEd3UpNgEpC8d1x-r40U'
    // android
    const data = await (0, sentNotification_1.sendFCMNotification)({ token: tooken, title: 'Test Notification', body: 'This is a test notification', data: {
            itemNumber: '1234567890',
            customerNo: '1234567890',
            price: '1234567890'
        } });
    await notification_model_1.Notifications.create({
        title: 'Test Notification',
        description: 'This is a test notification',
        userNumber: 11187
    });
    //  item number ,customer No , price
    res.json({ data });
}));
// Global error handling setup
(0, errorHandler_1.setupErrorHandlers)(app);
app.use(error_middleware_1.errorHandler);
// 🛠 Safe MSSQL sync with retry logic for deadlocks
async function safeMssqlSync() {
    const modelsToSync = Object.values(mmsql_1.sequelize.models).filter((model) => model.tableName !== 'discoutViews' && model.tableName !== 'GetDiscount' &&
        model.tableName !== 'Order_Header');
    for (const model of modelsToSync) {
        let retryCount = 0;
        const maxRetries = 3;
        while (retryCount < maxRetries) {
            try {
                console.log(`🔄 Syncing MSSQL model: ${model.tableName} (attempt ${retryCount + 1})`);
                // await model.sync({ alter: true });
                console.log(`✅ Synced: ${model.tableName}`);
                break; // Success, exit retry loop
            }
            catch (err) {
                retryCount++;
                // Check if it's a deadlock error
                if (err.code === 'EREQUEST' && err.number === 1205) {
                    console.warn(`⚠️ Deadlock detected for ${model.tableName}, retrying... (${retryCount}/${maxRetries})`);
                    if (retryCount < maxRetries) {
                        // Wait before retrying (exponential backoff)
                        await new Promise(resolve => setTimeout(resolve, 1000 * retryCount));
                        continue;
                    }
                }
                // If it's not a deadlock or we've exhausted retries
                console.log(err, 'the err');
                console.warn(`⚠️ Failed to sync ${model.tableName}: ${err.message}`);
                break;
            }
        }
    }
}
// Startup sequence
(0, db_1.testConnections)()
    .then(async () => {
    console.log('✅ Connected to both databases');
    await (0, postgres_1.syncPostgresModels)();
    console.log('✅ PostgreSQL models synchronized');
    await safeMssqlSync();
    console.log('✅ MSSQL models synchronized (excluding views)');
    await (0, wareHouseSetting_seeder_1.seedWarehouseSetting)();
    await (0, wareHouseSetting_seeder_1.seedHomeSetting)();
    app.listen(PORT, () => {
        console.log(`🚀 Server is running on http://localhost:${PORT}`);
        console.log(`📊 Dual database setup: MSSQL + PostgreSQL`);
    });
})
    .catch((error) => {
    console.error('❌ Database connection error:', error.message);
    process.exit(1);
});
