const {DataTypes}=require('sequelize');
const sequelize= require('../config/database');
const Product= sequelize.define('Product',{
    productid:{type:DataTypes.INTEGER,unique:true,primaryKey:true,autoIncrement:true},
    name:{type:DataTypes.STRING,allowNull:false},
    price:{type:DataTypes.FLOAT},
    quantity:{type:DataTypes.INTEGER},
    description:{type:DataTypes.TEXT},
    available:{type:DataTypes.BOOLEAN},
    //autocreation of id,createdAt,updatedAt by sequelize
});
module.exports=Product;
