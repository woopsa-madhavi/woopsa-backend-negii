"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendFCMNotification = sendFCMNotification;
exports.sendMultiFCMNotification = sendMultiFCMNotification;
// src/services/fcm.service.ts
const firebase_admin_1 = __importDefault(require("firebase-admin"));
const path_1 = __importDefault(require("path"));
const serviceAccount = require(path_1.default.join(__dirname, '../firebase/config.json'));
if (!firebase_admin_1.default.apps.length) {
    firebase_admin_1.default.initializeApp({
        credential: firebase_admin_1.default.credential.cert(serviceAccount),
    });
}
async function sendFCMNotification({ token, title, body, data = {}, }) {
    try {
        const message = {
            token,
            notification: {
                title,
                body,
            },
            data,
            android: {
                priority: 'high',
            },
            apns: {
                payload: {
                    aps: {
                        sound: 'default',
                    },
                },
            },
        };
        const response = await firebase_admin_1.default.messaging().send(message);
        console.log('✅ FCM Notification sent successfully:', response);
    }
    catch (error) {
        console.error('❌ FCM Notification Error:', error);
        throw error;
    }
}
async function sendMultiFCMNotification({ tokens, title, body, data = {}, }) {
    try {
        if (!tokens || tokens.length === 0) {
            console.warn('⚠️ No tokens provided for FCM notification.');
            return;
        }
        const message = {
            tokens,
            notification: {
                title,
                body,
            },
            data,
            android: {
                priority: 'high',
            },
            apns: {
                payload: {
                    aps: {
                        sound: 'default',
                    },
                },
            },
        };
        const response = await firebase_admin_1.default.messaging().sendEachForMulticast(message);
        console.log(`✅ FCM sent to ${response.successCount} of ${tokens.length} devices.`);
        if (response.failureCount > 0) {
            response.responses.forEach((resp, idx) => {
                if (!resp.success) {
                    console.error(`❌ Failure for token[${idx}]: ${tokens[idx]} - ${resp.error}`);
                }
            });
        }
    }
    catch (error) {
        console.error('❌ FCM Notification Error:', error);
        throw error;
    }
}
