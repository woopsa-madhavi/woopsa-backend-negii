"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductImage = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../../db");
class ProductImage extends sequelize_1.Model {
}
exports.ProductImage = ProductImage;
ProductImage.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    product_number: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    img_url: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    isAllow: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
}, {
    sequelize: db_1.postgresSequelize,
    tableName: 'product_images',
    modelName: 'ProductImage',
    timestamps: true,
});
