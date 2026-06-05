import { sequelize } from '../config/database.js';
import { seedCategorias } from './categoriaSeeder.js';
import { seedProductos } from './productoSeeder.js';
import { seedClientes } from './clienteSeeder.js';
import { seedUsuariosAdmin } from './usuarioAdminSeeder.js';

const runSeeders = async () => {
  try {
    console.log('⏳ Iniciando Seeding Idempotente...');
    
    // Aseguramos que las tablas existan antes de sembrar datos
    await sequelize.sync({ force: false });

    // Ejecutar seeders en orden (Categorias primero por la FK en Productos)
    await seedCategorias();
    await seedProductos();
    await seedClientes();
    await seedUsuariosAdmin();

    console.log('🚀 Proceso de Seeding finalizado con éxito');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error fatal en el Seeding:', error.message);
    process.exit(1);
  }
};

runSeeders();
