import { Router } from 'express';
import { categoriaController } from '../controllers/index.js';

const router = Router();

router.get('/', categoriaController.getAll);
router.get('/:id', categoriaController.getById);
router.post('/', categoriaController.create);
router.put('/:id', categoriaController.update);
router.delete('/:id', categoriaController.remove);

export default router;
