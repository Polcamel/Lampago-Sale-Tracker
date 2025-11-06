const { DataTypes } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    const Order = sequelize.define("Order", {
        id:{
            type: DataTypes.STRING,
            allownull: false,
            primaryKey: true,
        },
         OrderDate:{
            type: DataTypes.DATE,
            allownull: false
         },
         quantity:{
            type: DataTypes.INTEGER,
            allowNull: false,
         },
    })
    Order.associate = (models) => {
    };
    return Order;
};