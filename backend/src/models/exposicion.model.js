const mongoose = require('mongoose');

const exposicionSchema = new mongoose.Schema({
  codigo: { type: Number, required: true, unique: true },
  fecha: { type: String, required: true },
  hora: { type: String, required: true },
  tema: { type: String, required: true, maxlength: 200 },
  expositor: { type: String, required: true, maxlength: 150 },
  plataforma: { type: String, required: true, maxlength: 100 },
  cupoMaximo: { type: Number, default: null },
  activa: { type: Boolean, default: true },
}, { timestamps: true, collection: 'exposiciones' });

module.exports = mongoose.model('Exposicion', exposicionSchema);
