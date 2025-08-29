"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_router_1 = __importDefault(require("./auth.router"));
const retailer_routes_1 = __importDefault(require("./retailer.routes"));
const dual_database_routes_1 = __importDefault(require("./dual-database.routes"));
const manager_router_1 = __importDefault(require("./manager.router"));
const list_routes_1 = __importDefault(require("./list.routes"));
const sales_routes_1 = __importDefault(require("./sales.routes"));
const dashboard_routes_1 = __importDefault(require("./dashboard.routes"));
const router = (0, express_1.Router)();
// User routes
router.use('/auth', auth_router_1.default);
router.use('/retailer', retailer_routes_1.default);
router.use('/distrubutor', manager_router_1.default);
router.use('/dual-db', dual_database_routes_1.default);
router.use('/list', list_routes_1.default);
router.use('/sales', sales_routes_1.default);
router.use('/dashboard', dashboard_routes_1.default);
exports.default = router;
