import express from 'express';
const router = express.Router();

// Mock users
const users = [
  { id: '1', email: 'customer@cafe.com', name: 'John Customer', role: 'customer', password: 'password' },
  { id: '2', email: 'waiter@cafe.com', name: 'Jane Waiter', role: 'waiter', password: 'password' },
  { id: '3', email: 'chef@cafe.com', name: 'Mike Chef', role: 'chef', password: 'password' },
  { id: '4', email: 'admin@cafe.com', name: 'Sarah Admin', role: 'admin', password: 'password' },
];

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    res.json({ success: true, user });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

router.post('/register', (req, res) => {
  const { email, password, name, role } = req.body;
  if (users.find(u => u.email === email)) {
    return res.status(409).json({ success: false, message: 'Email already exists' });
  }
  const newUser = { id: Date.now().toString(), email, password, name, role };
  users.push(newUser);
  res.json({ success: true, user: newUser });
});

router.post('/logout', (req, res) => {
  res.json({ success: true });
});

export default router;
