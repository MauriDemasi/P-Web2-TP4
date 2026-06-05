import Categoria from "./categoriaModel.js";
import Cliente from "./clienteModel.js";
import Producto from "./productoModel.js";
import Pedido from "./pedidoModel.js";
import UsuarioAdmin from "./usuarioAdminModel.js";
import Direccion from "./direccionModel.js";
import DetallePedido from "./detallePedidoModel.js";

// --- Relaciones ---

// Categoria <-> Producto
Categoria.hasMany(Producto, { foreignKey: 'categoriaId' });
Producto.belongsTo(Categoria, { foreignKey: 'categoriaId' });

// Cliente <-> Direccion
Cliente.hasMany(Direccion, { foreignKey: 'clienteId' });
Direccion.belongsTo(Cliente, { foreignKey: 'clienteId' });

// Cliente <-> Pedido
Cliente.hasMany(Pedido, { foreignKey: 'clienteId' });
Pedido.belongsTo(Cliente, { foreignKey: 'clienteId' });

// Direccion <-> Pedido
Direccion.hasMany(Pedido, { foreignKey: 'direccionEnvioId' });
Pedido.belongsTo(Direccion, { foreignKey: 'direccionEnvioId' });

// Pedido <-> DetallePedido <-> Producto
Pedido.hasMany(DetallePedido, { foreignKey: 'pedidoId' });
DetallePedido.belongsTo(Pedido, { foreignKey: 'pedidoId' });

Producto.hasMany(DetallePedido, { foreignKey: 'productoId' });
DetallePedido.belongsTo(Producto, { foreignKey: 'productoId' });

// Opcional: Relación muchos a muchos mediante DetallePedido
Pedido.belongsToMany(Producto, { through: DetallePedido, foreignKey: 'pedidoId' });
Producto.belongsToMany(Pedido, { through: DetallePedido, foreignKey: 'productoId' });

export {
    Categoria,
    Cliente,
    Producto,
    Pedido,
    UsuarioAdmin,
    Direccion,
    DetallePedido
}