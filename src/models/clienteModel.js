import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export default sequelize.define('Clientes', {
   id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  apellido: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
  telefono: { type: DataTypes.STRING(30) },
  fechaNacimiento: { type: DataTypes.DATEONLY, field: 'fecha_nacimiento', allowNull: true },
  activo: { type: DataTypes.BOOLEAN, defaultValue: true },
}, {
  tableName: 'Clientes',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});