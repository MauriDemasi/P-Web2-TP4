import { UsuarioAdmin } from '../models/index.js';

export const seedUsuariosAdmin = async () => {
  const data = [
    { nombre: 'Admin', apellido: 'Poderoso', email: 'admin@tp4.com', password: 'admin123', activo: true },
    { nombre: 'Soporte', apellido: 'Tecnico', email: 'soporte@tp4.com', password: 'soporte123', activo: true }
  ];

  for (const item of data) {
    const [usuario, created] = await UsuarioAdmin.findOrCreate({
      where: { email: item.email },
      defaults: item
    });

    if (created) {
      console.log(`✅ Admin creado: ${item.email}`);
    } else {
      console.log(`ℹ️ Admin ya existe: ${item.email}`);
    }
  }
};
