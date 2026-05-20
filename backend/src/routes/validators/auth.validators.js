const { body } = require('express-validator');

const registroRules = [
  body('nombre').notEmpty().withMessage('El nombre es requerido').trim(),
  body('apellido').notEmpty().withMessage('El apellido es requerido').trim(),
  body('nacionalidad').notEmpty().withMessage('La nacionalidad es requerida').trim(),
  body('dni').notEmpty().withMessage('El DNI es requerido').trim(),
  body('email').isEmail().withMessage('Correo electronico invalido').normalizeEmail(),
  body('clave').isLength({ min: 8, max: 8 }).withMessage('La clave debe tener exactamente 8 caracteres'),
  body('temas').isObject().withMessage('Los temas deben ser un objeto'),
  body('temas').custom((temas) => {
    const algunoSeleccionado = Object.values(temas).some((v) => v === true);
    if (!algunoSeleccionado) throw new Error('Debes seleccionar al menos un tema de interes');
    return true;
  }),
];

const loginRules = [
  body('email').isEmail().withMessage('Correo electronico invalido').normalizeEmail(),
  body('clave').notEmpty().withMessage('La clave es requerida'),
];

module.exports = { registroRules, loginRules };
