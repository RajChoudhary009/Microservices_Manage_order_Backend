const Order = require('../models/Order');
const { getUser } = require('../clients/userClient');
const { getProduct } = require('../clients/productClient');
const { sendEvent } = require('../kafka/producer');

class OrderService {
  // ---------- STATIC: called without creating an object ----------
  static createError(message, status) {
    const error = new Error(message);
    error.status = status;
    return error;
  }

  static calculateTotal(price, quantity) {
    return (Number(price) * Number(quantity)).toFixed(2);
  }

  // ---------- PUBLIC ----------
  // Place an order (the whole flow is here)
  async placeOrder(data) {
    this.#validate(data);

    /// 1. Fetch the user from User Service (REST)
    const user = await getUser(data.userId);

    // 2. Fetch the product from Product Service (REST)
    const product = await getProduct(data.productId);

    // 3. Save the order in our own database (order_db)
    const order = await Order.create({
      userId: user.id,
      productId: product.id,
      productName: product.name,
      quantity: data.quantity,
      totalPrice: OrderService.calculateTotal(product.price, data.quantity),
    });

    // 4. Publish an event to Kafka (Notification Service listens)
    await this.#sendOrderEvent(order, user);

    return order;
  }

  async getOrderById(id) {
    const order = await Order.findByPk(id);
    if (!order) throw OrderService.createError('Order nahi mila', 404);
    return order;
  }

  // ---------- PRIVATE ----------
  #validate(data) {
    if (!data.userId || !data.productId || !data.quantity) {
      throw OrderService.createError('userId, productId aur quantity zaroori hain', 400);
    }
    if (Number(data.quantity) <= 0) {
      throw OrderService.createError('quantity 1 ya usse zyada honi chahiye', 400);
    }
  }

  // If Kafka fails the order stays saved (for now we only log the error)
  async #sendOrderEvent(order, user) {
    try {
      await sendEvent('order.placed', {
        orderId: order.id,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        productName: order.productName,
        quantity: order.quantity,
        totalPrice: order.totalPrice,
      });
      console.log(`Kafka: order.placed bhej diya (order #${order.id})`);
    } catch (err) {
      console.error('Kafka event nahi gaya:', err.message);
    }
  }
}

module.exports = OrderService;
