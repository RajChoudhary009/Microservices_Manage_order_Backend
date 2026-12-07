const { Kafka, logLevel } = require('kafkajs');

// Kafka consumer: event sunne wala (simple function, class nahi)
const kafka = new Kafka({
  clientId: 'notification-service',
  brokers: [process.env.KAFKA_BROKER],
  logLevel: logLevel.ERROR,
});

// groupId: Kafka isi naam se yaad rakhta hai ki kahan tak padha
const consumer = kafka.consumer({ groupId: 'notification-service' });

// asli project mein yahan asli email service lagti hai
function sendEmail(order) {
  console.log('----------------------------------------');
  console.log(`EMAIL TO: ${order.userName} <${order.userEmail}>`);
  console.log(`Aapka order #${order.orderId} place ho gaya.`);
  console.log(`${order.productName} x ${order.quantity} = Rs ${order.totalPrice}`);
  console.log('----------------------------------------');
}

async function startConsumer() {
  await consumer.connect();
  await consumer.subscribe({ topic: 'order.placed', fromBeginning: true });

  // jab bhi board pe nayi slip aaye, ye function chalega
  await consumer.run({
    eachMessage: async ({ message }) => {
      const order = JSON.parse(message.value.toString());
      sendEmail(order);
    },
  });

  console.log('Notification Service slip ka intezaar kar raha hai...');
}

module.exports = { startConsumer };
