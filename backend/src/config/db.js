const mongoose = require('mongoose');
const { MONGO_URI } = require('./env');

const conectarDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Conexion a MongoDB establecida correctamente');
  } catch (error) {
    console.error('No se pudo conectar a MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = { conectarDB };
