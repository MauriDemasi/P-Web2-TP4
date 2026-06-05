import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
import bcrypt from 'bcrypt';

export default sequelize.define('UsuarioAdmin', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  apellido: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  activo: { type: DataTypes.BOOLEAN, defaultValue: true },
  ultimoLogin: {
    type: DataTypes.DATE,
    allowNull: true,
  },
}, {
  tableName: 'UsuariosAdmin',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
  hooks: {
    beforeCreate: async (user) => {
      user.password = await bcrypt.hash(user.password, 10);
    },
  },
});