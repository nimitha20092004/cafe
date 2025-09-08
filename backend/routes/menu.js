import express from 'express';
const router = express.Router();

// Mock menu items
const menuItems = [
  { id: '1', name: 'Espresso', description: 'Strong coffee', price: 3, category: 'coffee', image: '', available: true },
  { id: '2', name: 'Cappuccino', description: 'Coffee with milk foam', price: 4, category: 'coffee', image: '', available: true },
  { id: '3', name: 'Croissant', description: 'Buttery pastry', price: 2.5, category: 'pastry', image: '', available: true },
];

router.get('/', (req, res) => {
  res.json(menuItems);
});

router.post('/', (req, res) => {
  const item = req.body;
  item.id = Date.now().toString();
  menuItems.push(item);
  res.json(item);
});

export default router;
