"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyAssociations = applyAssociations;
// models/index.ts or similar
const retailer_model_1 = require("./retailer.model");
const device_model_1 = require("./device.model");
const users_model_1 = require("./users.model");
const rolesPermission_model_1 = require("./rolesPermission.model");
const storyView_model_1 = require("./storyView.model");
const Story_model_1 = require("./Story.model");
function applyAssociations() {
    retailer_model_1.Retailer.hasMany(device_model_1.RetailerDevice, { foreignKey: 'customerNumber', sourceKey: 'Customer_Number' });
    device_model_1.RetailerDevice.belongsTo(retailer_model_1.Retailer, { foreignKey: 'customerNumber', targetKey: 'Customer_Number' });
    // Retailer.hasMany(Token, { foreignKey: 'retailerId' });
    // Token.belongsTo(Retailer, { foreignKey: 'retailerId' });
    users_model_1.WebUsers.hasMany(rolesPermission_model_1.RolePermission, {
        foreignKey: 'userId',
        as: 'permissions',
    });
    // Role permission belongs to one user
    rolesPermission_model_1.RolePermission.belongsTo(users_model_1.WebUsers, {
        foreignKey: 'userId',
        as: 'user',
    });
    Story_model_1.Story.hasMany(storyView_model_1.StoryView, {
        foreignKey: 'storyId',
        as: 'views',
    });
    storyView_model_1.StoryView.belongsTo(Story_model_1.Story, {
        foreignKey: 'storyId',
        as: 'story'
    });
}
