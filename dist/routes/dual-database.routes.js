"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
// import DualDatabaseController from '../controllers/dual-database.controller';
const router = (0, express_1.Router)();
// // PostgreSQL routes
// router.get('/postgres/users', DualDatabaseController.getPostgresUsers);
// router.post('/postgres/users', DualDatabaseController.createPostgresUser);
// // MSSQL routes
// router.get('/mssql/customers', DualDatabaseController.getMssqlCustomers);
// // Cross-database routes
// router.get('/both', DualDatabaseController.getDataFromBothDatabases);
// router.post('/transaction', DualDatabaseController.performCrossDatabaseTransaction);
exports.default = router;
