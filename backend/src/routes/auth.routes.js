const { Router } = require('express');
const { registro, login } = require('../controllers/auth.controller');
const { registroRules, loginRules } = require('./validators/auth.validators');

const router = Router();

// POST /api/auth/registro
router.post('/registro', registroRules, registro);

// POST /api/auth/login
router.post('/login', loginRules, login);

module.exports = router;
