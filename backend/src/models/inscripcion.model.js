const mongoose = require('mongoose');

const inscripcionSchema = new mongoose.Schema({
  usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  exposicionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exposicion', required: true },
}, { timestamps: true, collection: 'inscripciones' });

inscripcionSchema.index({ usuarioId: 1, exposicionId: 1 }, { unique: true });

module.exports = mongoose.model('Inscripcion', inscripcionSchema);
