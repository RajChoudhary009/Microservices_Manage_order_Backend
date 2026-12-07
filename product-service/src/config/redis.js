const { createClient } = require('redis');

// Connection to the Redis server (plain functions)
const client = createClient({ url: process.env.REDIS_URL });
client.on('error', (err) => console.error('Redis error:', err.message));

async function connectRedis() {
  await client.connect();
  console.log('Redis has been connected');
}

// Get the value of a key (null if it does not exist)
async function getCache(key) {
  return client.get(key);
}

// Store a value; the key is deleted automatically after ttlSeconds
async function setCache(key, value, ttlSeconds) {
  return client.set(key, value, { EX: ttlSeconds });
}

// Delete a key
async function deleteCache(key) {
  return client.del(key);
}

module.exports = { connectRedis, getCache, setCache, deleteCache };
