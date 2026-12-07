const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Design of the products table: only name, price, title
const Product = sequelize.define(
  'Product',
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
  },
  { tableName: 'products' }
);

module.exports = Product;
