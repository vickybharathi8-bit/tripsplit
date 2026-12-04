const amqp = require('amqplib');
let channel;
async function getChannel() {
  if (channel) return channel;
  try {
    const conn = await amqp.connect(process.env.RABBITMQ_URL);
    channel = await conn.createChannel();
    await channel.assertExchange('tripsplit.events', 'topic', { durable: true });
    return channel;
  } catch (error) {
    console.warn('RabbitMQ unavailable; event publish skipped:', error.message);
    return null;
  }
}
async function publish(routingKey, payload) {
  const ch = await getChannel();
  if (!ch) return false;
  return ch.publish('tripsplit.events', routingKey, Buffer.from(JSON.stringify(payload)), { persistent: true });
}
module.exports = { publish };
