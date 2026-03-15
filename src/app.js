const express = require('express');
const authMiddleware = require('./middlewares/authMiddleware');
const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(express.json());

// middleware global de autenticación
app.use(authMiddleware);

app.use('/api', userRoutes);

// endpoint inexistente
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
  });
});

module.exports = app;
