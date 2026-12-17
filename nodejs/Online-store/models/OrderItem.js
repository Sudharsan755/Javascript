const {DataTypes} = require('sequelize');
const sequelize = require('../config/database');
const OrderItem = sequelize.define('OrderItem',{
    orderItemId:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    quantity:{
        type: DataTypes.INTEGER,
        allowNull: false,
        validate:{
            min:1,
            isInt:true
        }
    },
    unitPrice:{
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    lineTotal:{
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
});

module.exports = OrderItem;
