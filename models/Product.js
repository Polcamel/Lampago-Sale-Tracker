const { DataTypes } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    const Product = sequelize.define("Product", {
        id:{
            type: DataTypes.STRING,
            allownull: false,
            primaryKey: true,
        },
         name:{
            type: DataTypes.STRING,
            allownull: false,
        },
         price:{
            type: DataTypes.Float,
            allownull: false,
        }
    })
    Product.associate = (models) => {
    };
    return Product;
};