"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const sendEmail = async ({ to, subject, html, text, attachments, }) => {
    try {
        const transporter = nodemailer_1.default.createTransport({
            service: process.env.MAIL_SERVICE,
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASSWORD,
            },
        });
        const fromName = process.env.EMAIL_FROM_NAME || "CDT TEAM";
        const fromAddress = process.env.MAIL_USER;
        const info = await transporter.sendMail({
            from: `"${fromName}" <${fromAddress}>`,
            to,
            subject,
            text,
            html,
            attachments,
        });
        console.log("✅ Email sent:", info.messageId);
        return true;
    }
    catch (error) {
        console.error("❌ Failed to send email:", error);
        return false;
    }
};
exports.sendEmail = sendEmail;
