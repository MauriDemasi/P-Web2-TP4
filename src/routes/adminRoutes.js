import { Router } from 'express';
import { adminController } from '../controllers/index.js';

const router = Router();

// Dashboard (Estadísticas rápidas)
router.get('/dashboard', adminController.getDashboardStats);

export default router;
