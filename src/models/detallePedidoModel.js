import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export default sequelize.define('DetallePedido', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  pedidoId: {
    type: DataTypes.INTEGER,
    field: 'pedido_id',
    allowNull: false,
    references: { model: 'Pedidos', key: 'id' },
  },
  productoId: {
    type: DataTypes.INTEGER,
    field: 'producto_id',
    allowNull: false,
    references: { model: 'Productos', key: 'id' },
  },
  cantidad: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
  precioUnitario: { type: DataTypes.DECIMAL(10, 2), field: 'precio_unitario', allowNull: false },
}, {
  tableName: 'Detalles_Pedidos',
  timestamps: false,
});
