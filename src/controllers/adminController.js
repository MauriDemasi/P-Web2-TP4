import { Categoria, Producto, Pedido, Cliente } from '../models/index.js';

export const getDashboardStats = async (req, res) => {
  try {
    const [totalCategorias, totalProductos, totalPedidos, totalClientes] = await Promise.all([
      Categoria.count(),
      Producto.count(),
      Pedido.count(),
      Cliente.count()
    ]);

    const pedidosRecientes = await Pedido.findAll({
      limit: 5,
      order: [['created_at', 'DESC']],
      include: [{ model: Cliente, attributes: ['nombre', 'apellido', 'email'] }],
      distinct: true
    });

    res.json({
      stats: {
        categorias: totalCategorias,
        productos: totalProductos,
        pedidos: totalPedidos,
        clientes: totalClientes
      },
      pedidosRecientes
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
