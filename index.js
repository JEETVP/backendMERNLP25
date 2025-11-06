// index.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Rutas
const userRoutes = require('./routes/user.route');
app.use('/api/users', userRoutes);

// Healthcheck
app.get('/', (req, res) => {
  res.json({ ok: true, service: 'API running' });
});

// 404
app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err);
  res
    .status(500)
    .json({
      message: 'Error interno del servidor',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
});

// Variables de entorno
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

// Conexión a MongoDB y arranque del servidor
mongoose.set('strictQuery', true);
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ Conexión a la base de datos exitosa');
    app.listen(PORT, () =>
      console.log(`🚀 Servidor escuchando en el puerto ${PORT}`)
    );
  })
  .catch((err) => {
    console.error('❌ Error al conectar a MongoDB:', err.message);
    process.exit(1);
  });
