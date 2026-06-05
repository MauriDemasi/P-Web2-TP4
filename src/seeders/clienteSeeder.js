import { Cliente } from '../models/index.js';

export const seedClientes = async () => {
  const data = [
    { nombre: 'Juan', apellido: 'Perez', email: 'juan@example.com', telefono: '11223344', activo: true },
    { nombre: 'Maria', apellido: 'Gomez', email: 'maria@example.com', telefono: '55667788', activo: true },
    { nombre: 'Carlos', apellido: 'Lopez', email: 'carlos@example.com', telefono: '99001122', activo: false }
  ];

  for (const item of data) {
    const [cliente, created] = await Cliente.findOrCreate({
      where: { email: item.email },
      defaults: item
    });

    if (created) {
      console.log(`✅ Cliente creado: ${item.email}`);
    } else {
      console.log(`ℹ️ Cliente ya existe: ${item.email}`);
    }
  }
};
