const { conectarDB } = require('../config/db');
const Usuario = require('./usuario.model');
const Exposicion = require('./exposicion.model');
const Inscripcion = require('./inscripcion.model');

module.exports = {
  conectarDB,
  Usuario,
  Exposicion,
  Inscripcion,
};
