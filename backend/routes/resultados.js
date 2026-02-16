const express = require('express');
const router = express.Router();
const {
    getResultados, getResultado, createResultado,
    updateResultado, validarResultado, resultadosPaciente
} = require('../controllers/resultadoController');
const { protect, authorize } = require('../middleware/auth');
const { idValidation } = require('../middleware/validators');

router.use(protect);

router.route('/')
    .get(getResultados)
    .post(authorize('admin', 'medico', 'laboratorio'), createResultado);

router.get('/paciente/:pacienteId', resultadosPaciente);

router.route('/:id')
    .get(idValidation, getResultado)
    .put(idValidation, authorize('admin', 'medico', 'laboratorio'), updateResultado);

router.patch('/:id/validar', idValidation, authorize('admin', 'medico'), validarResultado);

module.exports = router;
