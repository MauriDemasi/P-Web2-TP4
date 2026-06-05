import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const Categoria = sequelize.define('Categorias', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING(100), allowNull: false },
    descripcion: { type: DataTypes.TEXT },
}, {
    tableName: 'Categorias',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
});

export default Categoria