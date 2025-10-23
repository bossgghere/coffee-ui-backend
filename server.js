const express = require('express');
const { v4: uuidv4 } = require('uuid');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const { coffeeMenu } = require('./menu.js'); // 💡 import filtered coffee menu

// 🟢 GET /menu - only coffee items
app.get('/menu', (req, res) => {
  res.json({ menu: coffeeMenu });
});

// 🟠 POST /order
app.post('/order', (req, res) => {
  const { itemIds } = req.body;

  if (!itemIds || !Array.isArray(itemIds) || itemIds.length === 0) {
    return res.status(400).json({ error: 'Please provide a list of item IDs' });
  }

  const orderedItems = coffeeMenu.filter(item => itemIds.includes(item.id));
  const totalPrice = orderedItems.reduce((sum, item) => sum + item.price, 0);
  const orderId = uuidv4();

  res.json({ orderId, totalPrice, message: 'Order placed successfully' });
});

app.listen(PORT, () => {
  console.log(`🚀 Coffee server running at http://localhost:${PORT}`);
});
