const {DataTypes}=require('sequelize');
const sequelize= require('../config/database');
const Product= sequelize.define('Product',{
    productid:{type:DataTypes.INTEGER,unique:true,primaryKey:true,autoIncrement:true},
    name:{type:DataTypes.STRING,allowNull:false},
    price:{type:DataTypes.FLOAT,validate:{min:0}},
    quantity:{type:DataTypes.INTEGER,validate:{min:0,isInt:true}},
    description:{type:DataTypes.TEXT},
    available:{type:DataTypes.BOOLEAN},
    //autocreation of id,createdAt,updatedAt by sequelize
});
module.exports=Product;
