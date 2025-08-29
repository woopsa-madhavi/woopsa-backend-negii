"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Operations = void 0;
const sequelize_1 = require("sequelize");
const AppError_1 = require("./AppError");
class Operations {
    static async create(model, data) {
        try {
            return await model.create(data);
        }
        catch (error) {
            if (error.name === "SequelizeUniqueConstraintError") {
                throw new AppError_1.AppError(error.errors?.[0]?.ValidationErrorItem?.message ||
                    "Unique constraint failed", 400);
            }
            throw new AppError_1.AppError(error.message, 400);
        }
    }
    static async findById(model, id, options = {}) {
        try {
            return await model.findByPk(id, {
                include: options.include,
            });
        }
        catch (error) {
            throw new AppError_1.AppError(error.message, 400);
        }
    }
    static async findAll(model, options) {
        try {
            const { page = 1, limit = 10, order = [], include = [] } = options;
            const offset = (page - 1) * limit;
            const [data, total] = await Promise.all([
                model.findAll({
                    limit,
                    offset,
                    order,
                    include,
                }),
                model.count(),
            ]);
            return {
                data,
                total,
                page,
                limit,
            };
        }
        catch (error) {
            throw new AppError_1.AppError(error.message, 400);
        }
    }
    static async update(model, id, data) {
        try {
            const record = await model.findByPk(id);
            if (!record) {
                throw new AppError_1.AppError(`${model.name} not found`, 404);
            }
            await record.update(data);
            return record;
        }
        catch (error) {
            if (error instanceof AppError_1.AppError) {
                throw error;
            }
            throw new AppError_1.AppError(error.message, 400);
        }
    }
    static async delete(model, id) {
        try {
            const record = await model.findByPk(id);
            if (!record) {
                throw new AppError_1.AppError(`${model.name} not found`, 404);
            }
            await record.destroy();
            return true;
        }
        catch (error) {
            if (error instanceof AppError_1.AppError) {
                throw error;
            }
            throw new AppError_1.AppError(error.message, 400);
        }
    }
    static async findAndCountAll(model, options) {
        try {
            const { page = 1, perPage = 10, search, searchFields = [], where = {}, include = [], order = [], attributes = undefined, } = options;
            const offset = (page - 1) * perPage;
            // Search condition
            let searchCondition = {};
            if (search && searchFields.length > 0) {
                searchCondition = {
                    [sequelize_1.Op.or]: searchFields.map(field => ({
                        [field]: { [sequelize_1.Op.like]: `%${search}%` },
                    })),
                };
            }
            const finalWhere = {
                ...where,
                ...searchCondition,
            };
            const { rows: data, count: total } = await model.findAndCountAll({
                where: finalWhere,
                include,
                order,
                attributes,
                limit: perPage,
                offset,
            });
            return {
                data,
                total,
                page,
                perPage,
            };
        }
        catch (error) {
            throw new AppError_1.AppError(error.message, 400);
        }
    }
    static async findOne(model, where, options = {}) {
        try {
            return await model.findOne({
                where,
                include: options.include,
            });
        }
        catch (error) {
            throw new AppError_1.AppError(error.message, 400);
        }
    }
    static async findAllWithWhere(model, where, options) {
        try {
            const { page = 1, limit = 10, order = [], include = [] } = options;
            const offset = (page - 1) * limit;
            const [data, total] = await Promise.all([
                model.findAll({
                    where,
                    limit,
                    offset,
                    order,
                    include,
                }),
                model.count({ where }),
            ]);
            return {
                data,
                total,
                page,
                limit,
            };
        }
        catch (error) {
            throw new AppError_1.AppError(error.message, 400);
        }
    }
}
exports.Operations = Operations;
