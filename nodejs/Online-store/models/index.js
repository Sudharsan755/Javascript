const User = require('./User');
const Product = require('./Product');
const Order = require('./Order');
const OrderItem = require('./OrderItem');

// One user can have many order .User and Order
User.hasMany(Order,{foreignKey: 'userId'});
Order.belongsTo(User,{foreignKey: 'userId'});

// one Order can have many OrderItem
Order.hasMany(OrderItem,{foreignKey: 'orderId'});
OrderItem.belongsTo(Order,{foreignKey: 'orderId'});

// one Product can appear in many OrderItem
Product.hasMany(OrderItem,{foreignKey: 'productid'});
OrderItem.belongsTo(Product,{foreignKey: 'productid'});

module.exports = {
    User,
    Product,
    Order,
    OrderItem
};
