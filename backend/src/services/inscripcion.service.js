const Inscripcion = require('../models/inscripcion.model');
const Exposicion = require('../models/exposicion.model');

const obtenerPorUsuario = async (usuarioId) => {
  return Inscripcion.findOne({ usuarioId }).populate('exposicionId');
};

const inscribir = async (usuarioId, exposicionId) => {
  const yaInscrito = await Inscripcion.findOne({ usuarioId });
  if (yaInscrito) {
    const error = new Error('Ya tienes una inscripcion activa. Eliminala antes de inscribirte en otra');
    error.status = 409;
    throw error;
  }

  const exposicion = await Exposicion.findById(exposicionId);
  if (!exposicion || !exposicion.activa) {
    const error = new Error('La exposicion no existe o no esta disponible');
    error.status = 404;
    throw error;
  }

  return Inscripcion.create({ usuarioId, exposicionId });
};

const eliminar = async (usuarioId) => {
  const inscripcion = await Inscripcion.findOne({ usuarioId });
  if (!inscripcion) {
    const error = new Error('No tienes ninguna inscripcion activa');
    error.status = 404;
    throw error;
  }
  await inscripcion.deleteOne();
};

module.exports = { obtenerPorUsuario, inscribir, eliminar };
