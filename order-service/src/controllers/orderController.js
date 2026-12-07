const OrderService = require('../services/OrderService');

const orderService = new OrderService();

const create = async (req, res) => {
  try {
    const order = await orderService.placeOrder(req.body);
    res.status(201).json({ success: true, data: order });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, message: error.message });
  }
};

const getOne = async (req, res) => {
  try {
    const order = await orderService.getOrderById(req.params.id);
    res.json({ success: true, data: order });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, message: error.message });
  }
};

module.exports = { create, getOne };
