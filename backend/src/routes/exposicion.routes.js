const { Router } = require('express');
const { listar } = require('../controllers/exposicion.controller');

const router = Router();

router.get('/', listar);

module.exports = router;
