const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true, maxlength: 100 },
  apellido: { type: String, required: true, maxlength: 100 },
  nacionalidad: { type: String, required: true, maxlength: 100 },
  dni: { type: String, required: true, unique: true, maxlength: 20 },
  email: { type: String, required: true, unique: true, maxlength: 150 },
  clave: { type: String, required: true },
  temas: { type: Object, required: true, default: {} },
  otrosDetalle: { type: String, default: '' },
}, { timestamps: true, collection: 'usuarios' });

module.exports = mongoose.model('Usuario', usuarioSchema);
