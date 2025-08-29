"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const AppError_1 = require("../utils/AppError");
const constants_1 = require("../constants");
const helper_1 = require("../utils/helper");
const emails_1 = require("../view/emails");
const sendMail_1 = require("../utils/sendMail");
const moment_1 = __importDefault(require("moment"));
const distributor_model_1 = require("../models/mmsql/distributor.model");
const customer_model_1 = require("../models/mmsql/customer.model");
const salesrep_model_1 = require("../models/mmsql/salesrep.model");
const bcrypt_1 = __importDefault(require("bcrypt"));
const customerRoutes_model_1 = require("../models/mmsql/customerRoutes.model");
const otp_model_1 = require("../models/postgres/otp.model");
const retailer_model_1 = require("../models/postgres/retailer.model");
const device_model_1 = require("../models/postgres/device.model");
const token_model_1 = require("../models/postgres/token.model");
const forgotPassword_model_1 = require("../models/postgres/forgotPassword.model");
const users_model_1 = require("../models/postgres/users.model");
const rolesPermission_model_1 = require("../models/postgres/rolesPermission.model");
const salesSession_model_1 = __importDefault(require("../models/postgres/salesSession.model"));
const setting_model_1 = __importDefault(require("../models/postgres/setting.model"));
class AuthService {
    async signUp(body) {
        const isExist = await retailer_model_1.Retailer.findOne({
            where: { Customer_Number: body.account_number },
        });
        if (isExist) {
            throw new AppError_1.AppError(constants_1.AuthMessage.USER_ALREADY_EXISTS, 400);
        }
        const companyName = await distributor_model_1.Distributor.findOne({ attributes: ["D_Name"] });
        const findCustomer = await customer_model_1.Customer.findOne({
            where: { C_Number: body.account_number },
        });
        if (!findCustomer)
            throw new AppError_1.AppError(constants_1.AuthMessage.USER_NOT_FOUND, 400);
        const otp = (0, helper_1.generateOTP)();
        const expiresAt = (0, moment_1.default)().add(5, "minutes").toDate();
        const htmlContent = (0, emails_1.getPasswordTemplate)(findCustomer.C_Name || findCustomer.C_CoName || "", otp, companyName?.D_Name || "");
        const emailSent = await (0, sendMail_1.sendEmail)({
            to: findCustomer.C_Email,
            subject: `Your One-Time Password (OTP)`,
            html: htmlContent,
        });
        if (emailSent) {
            await otp_model_1.Otp.destroy({
                where: { customerId: body.account_number.toString(), role: "retailer" },
            });
            await otp_model_1.Otp.create({
                email: findCustomer.C_Email,
                otp,
                expiresAt,
                role: "retailer",
                adminId: null,
                customerId: body.account_number.toString(),
            });
        }
        return {
            email: findCustomer.C_Email,
            c_number: body.account_number,
        };
    }
    async verfiyRetailerOtp(body) {
        const { email_phone, otp } = body;
        console.log(body);
        const record = await otp_model_1.Otp.findOne({ where: { email: email_phone } });
        if (!record)
            throw new AppError_1.AppError(constants_1.AuthMessage.INVALID_CREDENTIALS, 400);
        if (record.otp !== otp)
            throw new AppError_1.AppError(constants_1.AuthMessage.OTP_NOT_MATCH, 400);
        const now = (0, moment_1.default)();
        const expiresAt = (0, moment_1.default)(record.expiresAt);
        if (now.isAfter(expiresAt))
            throw new AppError_1.AppError(constants_1.AuthMessage.OTP_EXPIRED, 400);
        await otp_model_1.Otp.destroy({ where: { email: email_phone } });
        await retailer_model_1.Retailer.create({
            Customer_Number: body.account_number,
        });
        return true;
    }
    async loginUser(body, req) {
        const { email_phone, isEmail, deviceToken } = body;
        const deviceId = req.headers['x-device-id'];
        const deviceName = req.headers['x-device-name'];
        const deviceType = req.headers['x-device-type'];
        let role = "retailer";
        let adminId = null;
        let customerId = null;
        const user = await customer_model_1.Customer.findOne({ where: { C_Email: email_phone } });
        const companyName = await distributor_model_1.Distributor.findOne({ attributes: ["D_Name"] });
        if (!user) {
            const distributor = await distributor_model_1.Distributor.findOne({ where: { D_Email: email_phone } });
            if (!distributor)
                throw new AppError_1.AppError(constants_1.AuthMessage.USER_NOT_FOUND, 400);
            adminId = distributor.PM_ID;
            role = "distributor";
            customerId = null;
        }
        else {
            const checkUser = await retailer_model_1.Retailer.findOne({ where: { Customer_Number: user?.C_Number, isActive: true, isAllow: true } });
            if (!checkUser)
                throw new AppError_1.AppError(constants_1.AuthMessage.USER_NOT_FOUND, 400);
            const device = await device_model_1.RetailerDevice.findOne({ where: { deviceId: deviceId, customerNumber: user.C_Number } });
            if (!device) {
                await device_model_1.RetailerDevice.create({
                    deviceId: deviceId,
                    deviceName: deviceName,
                    deviceType: deviceType,
                    customerNumber: user.C_Number,
                    deviceToken: deviceToken || "",
                });
                throw new AppError_1.AppError(constants_1.AuthMessage.DEVICE_NOT_ALLOWED_CONTACT_ADMIN, 400);
            }
            if (!device?.isAllow || !device?.sessionActive) {
                throw new AppError_1.AppError(constants_1.AuthMessage.DEVICE_NOT_ALLOWED_CONTACT_ADMIN, 400);
            }
            role = "retailer";
            customerId = user.C_Number.toString();
        }
        const otp = (0, helper_1.generateOTP)();
        const expiresAt = (0, moment_1.default)().add(5, "minutes").toDate();
        const htmlContent = (0, emails_1.getPasswordTemplate)(email_phone, otp, companyName?.D_Name || "");
        const emailSent = await (0, sendMail_1.sendEmail)({
            to: email_phone,
            subject: 'Your One-Time Password (OTP)',
            html: htmlContent,
        });
        await otp_model_1.Otp.destroy({ where: { email: email_phone } });
        if (emailSent) {
            await otp_model_1.Otp.create({
                email: email_phone,
                otp,
                expiresAt,
                role,
                adminId,
                customerId,
            });
            return true;
        }
    }
    async loginUserWithPassword(body, req) {
        const { email_phone, password, deviceToken } = body;
        const deviceId = req.headers['x-device-id'];
        const deviceName = req.headers['x-device-name'];
        const deviceType = req.headers['x-device-type'];
        // 1. Find customer in MySQL
        const user = await customer_model_1.Customer.findOne({ where: { C_Email: email_phone } });
        if (!user)
            throw new AppError_1.AppError(constants_1.AuthMessage.USER_NOT_FOUND, 400);
        // 2. Check retailer in PostgreSQL
        const retailer = await retailer_model_1.Retailer.findOne({
            where: {
                Customer_Number: user.C_Number,
                isActive: true,
                isAllow: true,
            },
        });
        if (!retailer)
            throw new AppError_1.AppError(constants_1.AuthMessage.USER_NOT_FOUND, 400);
        // 3. Device check
        const device = await device_model_1.RetailerDevice.findOne({
            where: { deviceId, customerNumber: user.C_Number },
        });
        if (!device) {
            await device_model_1.RetailerDevice.create({
                deviceId,
                deviceName,
                deviceType,
                customerNumber: user.C_Number,
                deviceToken: deviceToken || "",
            });
            throw new AppError_1.AppError(constants_1.AuthMessage.DEVICE_NOT_ALLOWED_CONTACT_ADMIN, 400);
        }
        if (!device.isAllow || !device.sessionActive) {
            throw new AppError_1.AppError(constants_1.AuthMessage.DEVICE_NOT_ALLOWED_CONTACT_ADMIN, 400);
        }
        // 4. Password validation
        if (!retailer.password)
            throw new AppError_1.AppError(constants_1.AuthMessage.PASSWORD_NOT_SET, 400);
        const isMatch = await bcrypt_1.default.compare(password, retailer.password);
        if (!isMatch)
            throw new AppError_1.AppError(constants_1.AuthMessage.PASSWORD_INCORRECT, 400);
        // 5. Generate token
        const token = (0, helper_1.generateToken)({
            id: user.C_Number,
            deviceId: device.id.toString(),
            role: 'retailer',
        });
        await token_model_1.Token.create({
            token,
            deviceId: device.id,
            retailerId: user.C_Number,
        });
        // 6. Fetch warehouse details
        const wareHouseDetail = await distributor_model_1.Distributor.findAll({
            attributes: ['D_Name', 'D_Addr1', 'D_City', 'D_State', 'D_Phone'],
        });
        // 7. Fetch store detail (includes salesRep and routes)
        const storeDetail = await customer_model_1.Customer.findOne({
            where: { C_Number: user.C_Number },
            attributes: [
                'C_CoName',
                'C_Number',
                'C_Address',
                'C_City',
                'C_State',
                'C_Phone',
                'LastPaymentAmount',
                'C_OrderDaySequence',
                'C_OrderDay'
            ],
            include: [
                {
                    model: salesrep_model_1.SalesRep,
                    as: 'salesRep',
                    attributes: ['S_Desc'],
                },
                {
                    model: customerRoutes_model_1.CustomerRoute,
                    as: 'Routes',
                    attributes: ['Route_Number', 'Stop_Number'],
                },
            ],
        });
        // 8. Final Response
        return {
            wareHouseDetail,
            storeDetail,
            role: 'retailer',
            token,
        };
    }
    async verfifyOpt(body, req) {
        const { email_phone, otp } = body;
        const deviceId = req.headers['x-device-id'];
        let token = null;
        const record = await otp_model_1.Otp.findOne({ where: { email: email_phone } });
        if (!record)
            throw new AppError_1.AppError(constants_1.AuthMessage.INVALID_CREDENTIALS, 400);
        if (record.otp !== otp)
            throw new AppError_1.AppError(constants_1.AuthMessage.OTP_NOT_MATCH, 400);
        const now = (0, moment_1.default)();
        const expiresAt = (0, moment_1.default)(record.expiresAt);
        if (now.isAfter(expiresAt))
            throw new AppError_1.AppError(constants_1.AuthMessage.OTP_EXPIRED, 400);
        await otp_model_1.Otp.destroy({ where: { email: email_phone } });
        const logo = await setting_model_1.default.findOne({ attributes: ["warehouseImage"] });
        if (record.role === "retailer") {
            const wareHouseDetail = await distributor_model_1.Distributor.findAll({
                attributes: ["D_Name", "D_Addr1", "D_City", "D_State", "D_Phone"],
            });
            if (record.customerId != null) {
                const storeDetail = await customer_model_1.Customer.findOne({
                    where: { C_Number: record.customerId },
                    attributes: [
                        "C_CoName",
                        "C_Number",
                        "C_Address",
                        "C_City",
                        "C_State",
                        "C_Phone",
                        "LastBalance",
                        "C_Number",
                        "C_OrderDay",
                    ],
                    include: [
                        {
                            model: salesrep_model_1.SalesRep,
                            as: "salesRep",
                            attributes: ["S_Desc"],
                        },
                        {
                            model: customerRoutes_model_1.CustomerRoute,
                            as: "Routes",
                            attributes: ["Route_Number", "Stop_Number"],
                        },
                    ],
                });
                const device = await device_model_1.RetailerDevice.findOne({ where: { deviceId: deviceId, customerNumber: storeDetail?.C_Number } });
                if (!device)
                    throw new AppError_1.AppError(constants_1.AuthMessage.DEVICE_NOT_ALLOWED_CONTACT_ADMIN, 400);
                token = (0, helper_1.generateToken)({
                    id: storeDetail?.C_Number,
                    deviceId: device.id.toString(),
                    role: "retailer",
                });
                await token_model_1.Token.create({
                    token: token,
                    deviceId: device.id,
                    retailerId: storeDetail?.C_Number,
                });
                return {
                    wareHouseDetail,
                    storeDetail,
                    role: "retailer",
                    token,
                    logo: logo?.warehouseImage || null
                };
            }
        }
        else {
            const wareHouseDetail = await distributor_model_1.Distributor.findAll({
                attributes: ["D_Name", "D_Addr1", "D_City", "D_State", "D_Phone", "PM_ID", "D_Logo"],
            });
            token = (0, helper_1.generateToken)({
                id: wareHouseDetail[0].PM_ID,
                wareHouseName: wareHouseDetail[0].D_Name,
                deviceId: null,
                role: "distributor",
            });
            return {
                wareHouseDetail,
                role: "distributor",
                token,
                logo: logo?.warehouseImage || null
            };
            // distributor login
        }
    }
    async resendOpt(body) {
        const { email_phone, isEmail } = body;
        await otp_model_1.Otp.destroy({ where: { email: email_phone } });
        let user;
        let role = "retailer";
        const companyName = await distributor_model_1.Distributor.findOne({ attributes: ["D_Name"] });
        if (isEmail) {
            user = await customer_model_1.Customer.findOne({ where: { C_Email: email_phone } });
            if (!user) {
                user = await distributor_model_1.Distributor.findOne({ where: { D_Email: email_phone } });
                role = "admin";
            }
        }
        else {
            user = await customer_model_1.Customer.findOne({ where: { C_Phone: email_phone } });
            if (!user) {
                user = await distributor_model_1.Distributor.findOne({ where: { D_Phone: email_phone } });
                role = "admin";
            }
        }
        if (!user) {
            throw new AppError_1.AppError(constants_1.AuthMessage.USER_NOT_FOUND, 400);
        }
        const otp = (0, helper_1.generateOTP)();
        const expiresAt = (0, moment_1.default)().add(5, "minutes").toDate();
        const htmlContent = (0, emails_1.getPasswordTemplate)(user?.C_Name || user?.C_CoName || "", otp, companyName?.D_Name || "");
        const emailSent = await (0, sendMail_1.sendEmail)({
            to: email_phone,
            subject: 'Your One-Time Password (OTP)',
            html: htmlContent,
        });
        if (emailSent) {
            let adminId = null;
            let customerId = null;
            if (role === "admin") {
                adminId = user.PM_ID;
            }
            else {
                if ("C_Number" in user) {
                    customerId = user.C_Number;
                }
            }
            await otp_model_1.Otp.destroy({ where: { email: email_phone } });
            await otp_model_1.Otp.create({
                email: email_phone,
                otp,
                expiresAt,
                role,
                adminId,
                customerId: customerId?.toString(),
            });
            return true;
        }
        else {
            throw new AppError_1.AppError(constants_1.AuthMessage.ERROR_IN_EMAIL, 400);
        }
    }
    async forgotPassword(body) {
        const { email } = body;
        const salesRep = await users_model_1.WebUsers.findOne({ where: { email: email } });
        const distributor = await distributor_model_1.Distributor.findOne({ where: { D_Email: email } });
        const user = await customer_model_1.Customer.findOne({ where: { C_Email: email } });
        if (!user && !salesRep && !distributor) {
            throw new AppError_1.AppError(constants_1.AuthMessage.USER_NOT_FOUND, 400);
        }
        if (user) {
            const isRetailerRegister = await retailer_model_1.Retailer.findOne({
                where: { Customer_Number: user?.C_Number, isActive: true },
            });
            if (!isRetailerRegister)
                throw new AppError_1.AppError(constants_1.AuthMessage.USER_NOT_FOUND, 400);
            const token = (0, helper_1.generateForgotPasswordToken)();
            const expiresAt = (0, moment_1.default)().add(5, "minutes").toDate();
            const resetLink = `${process.env.RESET_PASSWORD_URL}?token=${token}`;
            const htmlContent = (0, emails_1.generateResetPasswordEmail)(resetLink);
            const emailSent = await (0, sendMail_1.sendEmail)({
                to: email,
                subject: constants_1.EmailMessage.RESET_PASSWORD,
                html: htmlContent,
            });
            if (emailSent) {
                await forgotPassword_model_1.ForgotPasswordToken.create({
                    Customer_Number: user?.C_Number,
                    token: token,
                    expires_at: expiresAt,
                });
            }
        }
        else {
            if (salesRep) {
                if (!salesRep.isActive)
                    throw new AppError_1.AppError(constants_1.AuthMessage.USER_NOT_FOUND, 400);
                const token = (0, helper_1.generateForgotPasswordToken)();
                const expiresAt = (0, moment_1.default)().add(5, "minutes").toDate();
                const resetLink = `${process.env.RESET_PASSWORD_URL}?token=${token}`;
                const htmlContent = (0, emails_1.generateResetPasswordEmail)(resetLink);
                const emailSent = await (0, sendMail_1.sendEmail)({
                    to: email,
                    subject: constants_1.EmailMessage.RESET_PASSWORD,
                    html: htmlContent,
                });
                if (emailSent) {
                    await forgotPassword_model_1.ForgotPasswordToken.create({
                        WebUser_Id: salesRep.id,
                        token: token,
                        expires_at: expiresAt,
                    });
                }
            }
        }
        return true;
    }
    async resetPasswordWord(body) {
        const { token, newPassword } = body;
        const forgotPasswordToken = await forgotPassword_model_1.ForgotPasswordToken.findOne({ where: { token } });
        if (!forgotPasswordToken)
            throw new AppError_1.AppError(constants_1.AuthMessage.INVALID_CREDENTIALS, 400);
        const now = (0, moment_1.default)();
        const expiresAt = (0, moment_1.default)(forgotPasswordToken.expires_at);
        if (now.isAfter(expiresAt))
            throw new AppError_1.AppError(constants_1.AuthMessage.OTP_EXPIRED, 400);
        const newHashPassword = await (0, helper_1.hashPassword)(newPassword);
        let user;
        if (forgotPasswordToken.Customer_Number) {
            user = await retailer_model_1.Retailer.update({ password: newHashPassword }, { where: { Customer_Number: forgotPasswordToken.Customer_Number } });
        }
        else if (forgotPasswordToken.WebUser_Id) {
            user = await users_model_1.WebUsers.update({ password: newHashPassword }, { where: { id: forgotPasswordToken.WebUser_Id } });
        }
        else {
            throw new AppError_1.AppError(constants_1.AuthMessage.USER_NOT_FOUND, 400);
        }
        return user;
    }
    async changePassword(body, req) {
        const { old_password, new_password, confirm_password } = body;
        if (new_password !== confirm_password) {
            throw new AppError_1.AppError(constants_1.AuthMessage.PASSWORD_MISMATCH, 400);
        }
        const customerId = req.user?.id;
        if (!customerId) {
            throw new AppError_1.AppError(constants_1.AuthMessage.UNAUTHORIZED, 400);
        }
        const retailer = await retailer_model_1.Retailer.findOne({ where: { Customer_Number: customerId } });
        if (!retailer) {
            throw new AppError_1.AppError(constants_1.AuthMessage.USER_NOT_FOUND, 400);
        }
        if (!retailer.password) {
            throw new AppError_1.AppError(constants_1.AuthMessage.PASSWORD_NOT_SET, 400);
        }
        const isMatch = await bcrypt_1.default.compare(old_password, retailer.password);
        if (!isMatch) {
            throw new AppError_1.AppError(constants_1.AuthMessage.PASSWORD_INCORRECT, 400);
        }
        const hashedPassword = await (0, helper_1.hashPassword)(new_password);
        await retailer_model_1.Retailer.update({ password: hashedPassword }, { where: { Customer_Number: customerId } });
        return { message: constants_1.AuthMessage.PASSWORD_CHANGED };
    }
    async verifyToken(token) {
        console.log("🔍 Verifying token:", token);
        const isToken = await token_model_1.Token.findOne({ where: { token: token } });
        if (!isToken)
            return false;
        return true;
    }
    async loginSalesUser(body) {
        const isUserExist = await users_model_1.WebUsers.findOne({
            where: { email: body.email, status: true, isActive: true, },
        });
        const logo = await setting_model_1.default.findOne({ attributes: ["warehouseImage"] });
        if (!isUserExist) {
            throw new AppError_1.AppError(constants_1.AuthMessage.USER_NOT_FOUND, 400);
        }
        const checkPassword = await (0, helper_1.comparePassword)(body.password, isUserExist.password);
        if (!checkPassword) {
            throw new AppError_1.AppError(constants_1.AuthMessage.INVALID_PASS_EMAIL, 400);
        }
        const token = (0, helper_1.generateToken)({
            id: isUserExist.id,
            role: isUserExist.role,
            userNumber: isUserExist.userNumber,
        });
        const getUserRolesPermissions = await rolesPermission_model_1.RolePermission.findAll({ where: { userId: isUserExist.id } });
        const filtered = getUserRolesPermissions.filter(perm => perm.add || perm.edit || perm.view);
        const isSessionActive = await salesSession_model_1.default.findOne({ where: { userId: isUserExist.id } });
        let storeDetail = null;
        if (isSessionActive) {
            const store = await customer_model_1.Customer.findOne({
                where: { C_Number: isSessionActive.currentCustomerId }, attributes: ['C_CoName', 'C_Number', 'C_Address', 'C_City', 'C_State', 'C_Phone', 'LastBalance', 'C_Number', 'C_OrderDaySequence', 'C_OrderDay']
            });
            if (store) {
                storeDetail = store;
            }
        }
        const wholeStoreDetail = await distributor_model_1.Distributor.findOne({ attributes: ["D_Name", "D_Addr1", "D_City", "D_State", "D_Phone", "PM_ID"], });
        return {
            token: token,
            rolesPermission: filtered,
            logo: logo?.warehouseImage || null,
            role: 'sales',
            profile: {
                id: isUserExist.id,
                email: isUserExist.email,
                firstName: isUserExist.firstName,
                lastName: isUserExist.lastName,
                userNumber: isUserExist.userNumber,
                salesRepNumber: isUserExist.salesRepNumber,
                isSessionActive: isSessionActive
            },
            storeDetail: storeDetail,
            wholeStoreDetail: wholeStoreDetail
        };
    }
    async logoutRetailer(req) {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) {
            throw new AppError_1.AppError(constants_1.AuthMessage.MISSING_DEVICE_FIELDS, 400);
        }
        const tokenRecord = await token_model_1.Token.findOne({
            where: {
                token: token.trim(),
                isActive: true,
            },
        });
        if (!tokenRecord) {
            throw new AppError_1.AppError(constants_1.AuthMessage.INVALID_TOKEN, 403);
        }
        await token_model_1.Token.destroy({ where: { token: token } });
        return {
            message: constants_1.AuthMessage.LOGOUT_SUCCESS || "Logout successful",
        };
    }
    async deleteAccount(req) {
        const { id, role } = req.user;
        if (!id || !role) {
            throw new AppError_1.AppError(constants_1.AuthMessage.UNAUTHORIZED, 401);
        }
        if (role === 'sales') {
            await users_model_1.WebUsers.update({ isActive: false }, { where: { id } });
        }
        else if (role === 'retailer') {
            await retailer_model_1.Retailer.update({ isActive: false }, { where: { Customer_Number: id } });
        }
        else {
            throw new AppError_1.AppError(constants_1.AuthMessage.UNAUTHORIZED, 403);
        }
        return { message: "Account deactivated successfully." };
    }
}
exports.AuthService = AuthService;
