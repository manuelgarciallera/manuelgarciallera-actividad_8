const router = require('express').Router();

const { getAll, getById, getPosts, create, edit, remove } = require('../../controllers/autores.controller');
const { checkAutorId } = require('../../middlewares/autores.middleware');
const { validateSchema } = require('../../middlewares/validation.middleware');
const { autorSchema } = require('../../schemas/autores.schema');

// Rutas de /api/autores
router.get('/', getAll);
router.get('/:autorId', checkAutorId, getById);
// Posts escritos por un autor concreto
router.get('/:autorId/posts', checkAutorId, getPosts);
router.post('/', validateSchema(autorSchema), create);
router.put('/:autorId', checkAutorId, validateSchema(autorSchema), edit);
router.delete('/:autorId', checkAutorId, remove);

module.exports = router;