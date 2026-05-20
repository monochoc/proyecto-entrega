const { Router } = require('express');
const authRoutes = require('./auth.routes');
const exposicionRoutes = require('./exposicion.routes');
const inscripcionRoutes = require('./inscripcion.routes');

const router = Router();

router.use('/auth', authRoutes);
router.use('/exposiciones', exposicionRoutes);
router.use('/inscripciones', inscripcionRoutes);

module.exports = router;
