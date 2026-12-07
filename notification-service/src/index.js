require('dotenv').config();
const { startConsumer } = require('./consumer');

startConsumer().catch((error) => {
  console.error('Notification Service start nahi hua:', error.message);
  process.exit(1);
});
