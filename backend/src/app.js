require('dotenv').config(); // ✅ load env first
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');

// Routes
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

// Database + Models
const { sequelize, User } = require('./models');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// 404 Route
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// ✅ Auto-create test user on startup
(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });

    const existing = await User.findOne({ where: { email: 'test@example.com' } });
    if (!existing) {
      const hashed = await bcrypt.hash('123456', 10);
      await User.create({
        name: 'Test User',
        email: 'test@example.com',
        password: hashed,
      });
      console.log('✅ Test user created: test@example.com / 123456');
    } else {
      console.log('ℹ️ Test user already exists: test@example.com');
    }
  } catch (err) {
    console.error('❌ Database connection error:', err);
  }
})();

// Start Server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

