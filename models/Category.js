const { DataTypes } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  const Category = sequelize.define("Category", {

    id: {
      type: DataTypes.STRING,
      allownull: false,
      primaryKey: true,
    },
  name: {
      type: DataTypes.STRING,
      allownull: false,
    },
     description: {
      type: DataTypes.STRING,
      allownull: false,
     }
  });

     Category.associate = (models) => {
        category.hasMany(models.Question)
    }
  return Category;
};
