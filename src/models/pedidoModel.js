import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export default sequelize.define('Pedidos', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  numeroPedido: {
    type: DataTypes.STRING(20),
    field: 'numero_pedido',
    unique: true,
  },
  clienteId: {
    type: DataTypes.INTEGER,
    field: 'cliente_id',
    allowNull: false,
    references: { model: 'Clientes', key: 'id' },
  },
  direccionEnvioId: {
    type: DataTypes.INTEGER,
    field: 'direccion_envio_id',
    references: { model: 'Direcciones', key: 'id' },
  },
  estado: {
    type: DataTypes.ENUM('pendiente', 'confirmado', 'preparando', 'enviado', 'entregado', 'cancelado'),
    defaultValue: 'pendiente',
  },
  subtotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  descuento: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  notas: { type: DataTypes.TEXT },
}, {
  tableName: 'Pedidos',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  hooks: {
    beforeCreate: async (pedido) => {
      const timestamp = Date.now().toString().slice(-6);
      const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
      pedido.numeroPedido = `MS-${timestamp}${random}`;
    },
  },
});