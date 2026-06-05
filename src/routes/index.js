import { Router } from 'express';
import categoriaRoutes from './categoriaRoutes.js';
import productoRoutes from './productoRoutes.js';
import clienteRoutes from './clienteRoutes.js';
import pedidoRoutes from './pedidoRoutes.js';
import usuarioAdminRoutes from './usuarioAdminRoutes.js';
import adminRoutes from './adminRoutes.js';

const router = Router();

// Ruta de bienvenida
router.get('/', (req, res) => {
  res.json({ mensaje: 'Bienvenido a la API del TP4' });
});

// Rutas de la API
router.use('/categorias', categoriaRoutes);
router.use('/productos', productoRoutes);
router.use('/clientes', clienteRoutes);
router.use('/pedidos', pedidoRoutes);
router.use('/usuarios-admin', usuarioAdminRoutes);
router.use('/admin', adminRoutes);

export default router;
