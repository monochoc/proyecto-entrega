const bcrypt = require('bcryptjs');

const SALT_ROUNDS = 10;

const hashearClave = async (clave) => {
  return bcrypt.hash(clave, SALT_ROUNDS);
};

const compararClave = async (claveTexto, claveHasheada) => {
  return bcrypt.compare(claveTexto, claveHasheada);
};

module.exports = { hashearClave, compararClave };
