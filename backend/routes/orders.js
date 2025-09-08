import express from 'express';
const router = express.Router();

// Mock orders
let orders = [];

router.get('/', (req, res) => {
  res.json(orders);
});

router.post('/', (req, res) => {
  const order = req.body;
  order.id = Date.now().toString();
  order.status = 'pending';
  order.createdAt = new Date();
  order.updatedAt = new Date();
  orders.push(order);
  res.json(order);
});

router.put('/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const order = orders.find(o => o.id === id);
  if (order) {
    order.status = status;
    order.updatedAt = new Date();
    res.json(order);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

export default router;
