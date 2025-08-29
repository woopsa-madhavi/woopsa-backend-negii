

// models/index.ts or similar
import { Retailer } from './retailer.model';
import { RetailerDevice } from './device.model';
import { Token } from './token.model';
import { WebUsers } from './users.model';
import { RolePermission } from './rolesPermission.model';
import { StoryView } from './storyView.model';
import { Story } from './Story.model';
import { WebLocation } from './webLocation.model';

export function applyAssociations(): void {



Retailer.hasMany(RetailerDevice, { foreignKey: 'customerNumber', sourceKey: 'Customer_Number' });
RetailerDevice.belongsTo(Retailer, { foreignKey: 'customerNumber', targetKey: 'Customer_Number' });
// Retailer.hasMany(Token, { foreignKey: 'retailerId' });
// Token.belongsTo(Retailer, { foreignKey: 'retailerId' });

WebUsers.hasMany(RolePermission, {
  foreignKey: 'userId',
  as: 'permissions',

});

// Role permission belongs to one user
RolePermission.belongsTo(WebUsers, {
  foreignKey: 'userId',
  as: 'user',
});
Story.hasMany(StoryView, {
  foreignKey: 'storyId',
  as: 'views',
});

StoryView.belongsTo(Story, {
  foreignKey: 'storyId',
  as: 'story'
});

// WebLocation associations can be added here if needed in the future
}