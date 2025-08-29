"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postgresSequelize = exports.syncPostgresModels = void 0;
const db_1 = require("../../db");
Object.defineProperty(exports, "postgresSequelize", { enumerable: true, get: function () { return db_1.postgresSequelize; } });
const associate_1 = require("./associate");
(0, associate_1.applyAssociations)();
// Sync all PostgreSQL models
const syncPostgresModels = async () => {
    try {
        await db_1.postgresSequelize.sync({ alter: true });
        console.log('PostgreSQL models synchronized successfully');
    }
    catch (error) {
        console.error('Error synchronizing PostgreSQL models:', error);
    }
};
exports.syncPostgresModels = syncPostgresModels;
