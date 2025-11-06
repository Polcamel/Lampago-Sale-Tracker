const { DataTypes } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    const Customer = sequelize.define("Customer", {
        id:{
            type: DataTypes.STRING,
            allownull: false,
            primaryKey: true,
        },
         name:{
            type: DataTypes.STRING,
            allownull: false
         },
         email: {
            type: DataTypes.STRING,
            allownull: false,
            unique: true,
            validate: {
                isEmail: true,
            }
         },

    })
    Customer.associate = (models) => {
        Customer.hasMany(models.Result)
    }
    return Customer;
}