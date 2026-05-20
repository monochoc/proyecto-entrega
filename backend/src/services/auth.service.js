const Usuario = require('../models/usuario.model');
const { hashearClave, compararClave } = require('../utils/bcrypt');

const registrar = async (datos) => {
  const { nombre, apellido, nacionalidad, dni, email, clave, temas, otrosDetalle } = datos;

  const emailNormalizado = email.trim().toLowerCase();
  const dniNormalizado = dni.trim();

  const existeEmail = await Usuario.findOne({ email: emailNormalizado });
  if (existeEmail) {
    const error = new Error('El correo ya esta registrado');
    error.status = 409;
    throw error;
  }

  const existeDni = await Usuario.findOne({ dni: dniNormalizado });
  if (existeDni) {
    const error = new Error('El RUT ya esta registrado');
    error.status = 409;
    throw error;
  }

  const claveHasheada = await hashearClave(clave);

  const nuevoUsuario = await Usuario.create({
    nombre: nombre.trim(),
    apellido: apellido.trim(),
    nacionalidad: nacionalidad.trim(),
    dni: dniNormalizado,
    email: emailNormalizado,
    clave: claveHasheada,
    temas,
    otrosDetalle: otrosDetalle?.trim() || '',
  });

  const { clave: _, ...usuarioSinClave } = nuevoUsuario.toObject();
  return usuarioSinClave;
};

const login = async ({ email, clave }) => {
  const emailNormalizado = email.trim().toLowerCase();

  const usuario = await Usuario.findOne({ email: emailNormalizado });
  if (!usuario) {
    const error = new Error('Credenciales incorrectas');
    error.status = 401;
    throw error;
  }

  const claveValida = await compararClave(clave, usuario.clave);
  if (!claveValida) {
    const error = new Error('Credenciales incorrectas');
    error.status = 401;
    throw error;
  }

  const { clave: _, ...usuarioSinClave } = usuario.toObject();
  return { usuario: usuarioSinClave };
};

module.exports = { registrar, login };
