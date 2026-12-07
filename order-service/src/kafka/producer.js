const { Kafka, logLevel } = require('kafkajs');

// Kafka producer: sends events (plain functions, no class)
const kafka = new Kafka({
  clientId: 'order-service',
  brokers: [process.env.KAFKA_BROKER],
  logLevel: logLevel.ERROR,
});
const producer = kafka.producer();

async function connectProducer() {
  await producer.connect();
  console.log('Kafka producer has been connected');
}

// topic (board) pe slip laga do
async function sendEvent(topic, data) {
  await producer.send({
    topic,
    messages: [{ value: JSON.stringify(data) }],
  });
}

module.exports = { connectProducer, sendEvent };
