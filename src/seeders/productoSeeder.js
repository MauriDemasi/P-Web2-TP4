import { Producto, Categoria } from '../models/index.js';

export const seedProductos = async () => {
  const data = [
    { nombre: 'Celular Samsung S23', precio: 1200.50, stock: 10, categoriaNombre: 'Electrónica' },
    { nombre: 'Smart TV 50"', precio: 850.00, stock: 5, categoriaNombre: 'Electrónica' },
    { nombre: 'Sofá 3 Cuerpos', precio: 450.00, stock: 2, categoriaNombre: 'Hogar' },
    { nombre: 'Remera Algodón', precio: 25.99, stock: 100, categoriaNombre: 'Indumentaria' },
    { nombre: 'Zapatillas Running', precio: 120.00, stock: 30, categoriaNombre: 'Deportes' }
  ];

  for (const item of data) {
    // Independencia de Entorno: Buscamos la categoria por nombre
    const categoria = await Categoria.findOne({ where: { nombre: item.categoriaNombre } });
    
    if (categoria) {
      const [producto, created] = await Producto.findOrCreate({
        where: { nombre: item.nombre },
        defaults: {
          ...item,
          categoriaId: categoria.id
        }
      });

      if (created) {
        console.log(`✅ Producto creado: ${item.nombre}`);
      } else {
        console.log(`ℹ️ Producto ya existe: ${item.nombre}`);
      }
    } else {
      console.warn(`⚠️ No se pudo sembrar "${item.nombre}" porque la categoría "${item.categoriaNombre}" no existe.`);
    }
  }
};
