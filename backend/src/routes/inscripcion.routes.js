const { Router } = require('express');
const { obtenerMia, inscribir, eliminar } = require('../controllers/inscripcion.controller');

const router = Router();

router.get('/mia', obtenerMia);
router.post('/', inscribir);
router.delete('/', eliminar);

module.exports = router;
