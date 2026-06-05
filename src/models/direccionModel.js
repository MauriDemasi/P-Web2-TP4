import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export default sequelize.define('Direcciones', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  calle: { type: DataTypes.STRING(200), allowNull: false },
  numero: { type: DataTypes.STRING(20), allowNull: false },
  piso: { type: DataTypes.STRING(10) },
  departamento: { type: DataTypes.STRING(10) },
  ciudad: { type: DataTypes.STRING(100), allowNull: false },
  provincia: { type: DataTypes.STRING(100), allowNull: false },
  codigoPostal: { type: DataTypes.STRING(20), field: 'codigo_postal', allowNull: false },
  clienteId: {
    type: DataTypes.INTEGER,
    field: 'cliente_id',
    allowNull: false,
    references: { model: 'Clientes', key: 'id' },
  },
}, {
  tableName: 'Direcciones',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});
