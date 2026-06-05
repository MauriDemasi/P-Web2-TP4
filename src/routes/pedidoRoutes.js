import { Router } from 'express';
import { pedidoController } from '../controllers/index.js';

const router = Router();

router.get('/', pedidoController.getAll);
router.get('/:id', pedidoController.getById);
router.post('/', pedidoController.create);
router.patch('/:id/estado', pedidoController.updateStatus);
router.delete('/:id', pedidoController.remove);

export default router;
