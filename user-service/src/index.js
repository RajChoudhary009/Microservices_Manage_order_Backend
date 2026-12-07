require('dotenv').config();
const express = require('express');
const sequelize = require('./config/database');
require('./models/User'); // model must be loaded so that sync can create the table
const userRoutes = require('./routes/user.routes');

const app = express();
app.use(express.json());
app.use('/users', userRoutes);

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); // creates the table if it does not exist
    app.listen(process.env.PORT, () =>
      console.log(`User Service has been started at: http://localhost:${process.env.PORT}`)
    );
  } catch (error) {
    console.error('User Service start nahi hua:', error.message);
    process.exit(1);
  }
}

start();
