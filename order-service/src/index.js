require('dotenv').config();
const express = require('express');
const sequelize = require('./config/database');
const { connectProducer } = require('./kafka/producer');
require('./models/Order'); // model must be loaded so that sync can create the table
const orderRoutes = require('./routes/order.routes');

const app = express();
app.use(express.json());
app.use('/orders', orderRoutes);

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    await connectProducer();
    app.listen(process.env.PORT, () =>
      console.log(`Order Service chal raha hai: http://localhost:${process.env.PORT}`)
    );
  } catch (error) {
    console.error('Order Service start nahi hua:', error.message);
    process.exit(1);
  }
}

start();
