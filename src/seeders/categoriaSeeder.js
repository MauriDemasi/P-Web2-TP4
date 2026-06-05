import { Categoria } from '../models/index.js';

export const seedCategorias = async () => {
  const data = [
    { nombre: 'Electrónica', descripcion: 'Gadgets y dispositivos electrónicos' },
    { nombre: 'Hogar', descripcion: 'Artículos para el hogar' },
    { nombre: 'Indumentaria', descripcion: 'Ropa y accesorios' },
    { nombre: 'Deportes', descripcion: 'Artículos deportivos' }
  ];

  for (const item of data) {
    // 1. Verifica por atributo único (nombre)
    // 2. Si no existe, lo crea
    const [categoria, created] = await Categoria.findOrCreate({
      where: { nombre: item.nombre },
      defaults: item
    });

    if (created) {
      console.log(`✅ Categoría creada: ${item.nombre}`);
    } else {
      console.log(`ℹ️ Categoría ya existe: ${item.nombre}`);
    }
  }
};
