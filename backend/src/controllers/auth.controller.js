const authService = require('../services/auth.service');
const { ok, created, error } = require('../utils/response');
const { validationResult } = require('express-validator');

const registro = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return error(res, 'Datos invalidos', 400, errores.array());
  }

  try {
    const usuario = await authService.registrar(req.body);
    return created(res, 'Usuario registrado correctamente', { usuario });
  } catch (err) {
    return error(res, err.message, err.status || 500);
  }
};

const login = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return error(res, 'Datos invalidos', 400, errores.array());
  }

  try {
    const resultado = await authService.login(req.body);
    return ok(res, 'Login exitoso', resultado);
  } catch (err) {
    return error(res, err.message, err.status || 500);
  }
};

module.exports = { registro, login };
