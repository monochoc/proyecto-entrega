const Exposicion = require('../models/exposicion.model');

const listarActivas = async () => {
  return Exposicion.find({ activa: true }).sort({ fecha: 1, hora: 1 });
};

module.exports = { listarActivas };
