import { Pedido, Cliente, DetallePedido, Producto, Direccion } from '../models/index.js';
import { sequelize } from '../config/database.js';

// Ver todos los pedidos (para la lista del admin)
export const getAll = async (req, res) => {
  try {
    const items = await Pedido.findAll({
      include: [{ model: Cliente, attributes: ['nombre', 'apellido', 'email'] }],
      order: [['created_at', 'DESC']]
    });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Ver detalle de un pedido (con sus productos)
export const getById = async (req, res) => {
  try {
    const item = await Pedido.findByPk(req.params.id, {
      include: [
        { model: Cliente },
        { model: Direccion },
        { 
          model: DetallePedido, 
          include: [{ model: Producto, attributes: ['nombre', 'precio'] }] 
        }
      ]
    });
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear un pedido con sus detalles (Transacción balanceada)
export const create = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { clienteId, direccionEnvioId, subtotal, descuento, total, notas, items } = req.body;

    // 1. Validaciones previas manuales para errores claros
    const [cliente, direccion] = await Promise.all([
      Cliente.findByPk(clienteId),
      direccionEnvioId ? Direccion.findByPk(direccionEnvioId) : Promise.resolve(true)
    ]);

    if (!cliente) return res.status(400).json({ error: `El cliente con ID ${clienteId} no existe` });
    if (!direccion) return res.status(400).json({ error: `La dirección con ID ${direccionEnvioId} no existe` });

    // 2. Crear el encabezado del pedido
    const pedido = await Pedido.create({
      clienteId, direccionEnvioId, subtotal, descuento, total, notas
    }, { transaction: t });

    // 3. Validar que todos los productos en el array existen
    if (items && items.length > 0) {
      const productIds = items.map(p => p.productoId);
      const productosEncontrados = await Producto.findAll({
        where: { id: productIds }
      });

      if (productosEncontrados.length !== [...new Set(productIds)].length) {
        await t.rollback();
        return res.status(400).json({ 
          error: "Uno o más IDs de productos no existen en la base de datos",
          idsEnviados: productIds,
          idsEncontrados: productosEncontrados.map(p => p.id) 
        });
      }

      // Validar stock suficiente para cada producto
      for (const item of items) {
        const producto = productosEncontrados.find(p => p.id === item.productoId);
        if (!producto || producto.stock < item.cantidad) {
          await t.rollback();
          return res.status(400).json({
            error: `Stock insuficiente para "${producto?.nombre || 'producto desconocido'}". Disponible: ${producto?.stock || 0}, solicitado: ${item.cantidad}`
          });
        }
      }

      const detalles = items.map(p => ({
        pedidoId: pedido.id,
        productoId: p.productoId,
        cantidad: p.cantidad,
        precioUnitario: p.precioUnitario
      }));

      await DetallePedido.bulkCreate(detalles, { 
        transaction: t,
        validate: true 
      });

      // Descontar stock
      for (const item of items) {
        await Producto.increment(
          { stock: -item.cantidad },
          { where: { id: item.productoId }, transaction: t }
        );
      }
    }

    await t.commit();
    res.status(201).json(pedido);
  } catch (error) {
    if (t) await t.rollback();
    res.status(400).json({ error: error.message });
  }
};

// Actualizar estado del pedido (Tarea principal del Admin)
export const updateStatus = async (req, res) => {
  try {
    const { estado } = req.body;
    const pedido = await Pedido.findByPk(req.params.id);
    
    if (!pedido) return res.status(404).json({ error: 'No encontrado' });
    
    await pedido.update({ estado });
    res.json({ mensaje: 'Estado actualizado', pedido });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar pedido
export const remove = async (req, res) => {
  try {
    const item = await Pedido.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    await item.destroy();
    res.json({ mensaje: 'Eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
