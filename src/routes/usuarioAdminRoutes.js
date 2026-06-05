import { Router } from 'express';
import { usuarioAdminController } from '../controllers/index.js';

const router = Router();

router.get('/', usuarioAdminController.getAll);
router.get('/:id', usuarioAdminController.getById);
router.post('/', usuarioAdminController.create);
router.put('/:id', usuarioAdminController.update);
router.delete('/:id', usuarioAdminController.remove);

export default router;
