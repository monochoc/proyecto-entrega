const inscripcionService = require('../services/inscripcion.service');
const { ok, created, error } = require('../utils/response');

const obtenerMia = async (req, res) => {
  try {
    const inscripcion = await inscripcionService.obtenerPorUsuario(req.query.usuarioId);
    return ok(res, 'Inscripcion obtenida', { inscripcion });
  } catch (err) {
    return error(res, err.message, err.status || 500);
  }
};

const inscribir = async (req, res) => {
  try {
    const inscripcion = await inscripcionService.inscribir(req.body.usuarioId, req.body.exposicionId);
    return created(res, 'Inscripcion realizada correctamente', { inscripcion });
  } catch (err) {
    return error(res, err.message, err.status || 500);
  }
};

const eliminar = async (req, res) => {
  try {
    await inscripcionService.eliminar(req.body.usuarioId);
    return ok(res, 'Inscripcion eliminada');
  } catch (err) {
    return error(res, err.message, err.status || 500);
  }
};

module.exports = { obtenerMia, inscribir, eliminar };
