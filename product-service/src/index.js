require('dotenv').config();
const express = require('express');
const sequelize = require('./config/database');
const { connectRedis } = require('./config/redis');
require('./models/Product'); // model must be loaded so that sync can create the table
const productRoutes = require('./routes/product.routes');

const app = express();
app.use(express.json());
app.use('/products', productRoutes);

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    await connectRedis();
    app.listen(process.env.PORT, () =>
      console.log(`Product Service has been started at: http://localhost:${process.env.PORT}`)
    );
  } catch (error) {
    console.error('Product Service start nahi hua:', error.message);
    process.exit(1);
  }
}

start();
