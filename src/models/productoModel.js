import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export default sequelize.define('Productos', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(200), allowNull: false },
  descripcion: { type: DataTypes.TEXT },
  precio: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  stock: { type: DataTypes.INTEGER, defaultValue: 0 },
  marca: { type: DataTypes.STRING(100) },
  modelo: { type: DataTypes.STRING(100) },
  condicion: {
    type: DataTypes.ENUM('nuevo', 'usado', 'reacondicionado'),
    defaultValue: 'nuevo',
  },
  categoriaId: {
    type: DataTypes.INTEGER,
    field: 'categoria_id',
    allowNull: false,
    references: { model: 'Categorias', key: 'id' },
  },

}, {
  tableName: 'Productos',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});