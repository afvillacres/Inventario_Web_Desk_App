import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed de prueba...\n");

  // --- USUARIOS ---
  const adminHash = await bcrypt.hash("123456", 10);
  const clienteHash = await bcrypt.hash("123456", 10);

  const admin = await prisma.usuario.upsert({
    where: { email: "admin@inventario.com" },
    update: { password: adminHash },
    create: {
      nombre: "Administrador",
      email: "admin@inventario.com",
      password: adminHash,
      rol: "ADMIN",
    },
  });
  console.log(`✅ Admin: ${admin.email} (rol: ${admin.rol})`);

  const cliente = await prisma.usuario.upsert({
    where: { email: "cliente@test.com" },
    update: { password: clienteHash },
    create: {
      nombre: "Cliente Test",
      email: "cliente@test.com",
      password: clienteHash,
      rol: "CLIENTE",
    },
  });
  console.log(`✅ Cliente: ${cliente.email} (rol: ${cliente.rol})`);

  // --- CATEGORÍAS ---
  const categoriasData = [
    { nombre: "Electrónica", descripcion: "Dispositivos electrónicos y gadgets" },
    { nombre: "Ropa", descripcion: "Prendas de vestir y accesorios" },
    { nombre: "Alimentos", descripcion: "Productos alimenticios y bebidas" },
    { nombre: "Herramientas", descripcion: "Herramientas manuales y eléctricas" },
    { nombre: "Deportes", descripcion: "Artículos deportivos y fitness" },
  ];

  const categorias = [];
  for (const cat of categoriasData) {
    const created = await prisma.categoria.upsert({
      where: { nombre: cat.nombre },
      update: { descripcion: cat.descripcion },
      create: cat,
    });
    categorias.push(created);
    console.log(`✅ Categoría: ${created.nombre}`);
  }

  // --- PRODUCTOS ---
  const productosData = [
    { nombre: "Laptop HP Pavilion", precio: 2499.99, stock: 15, descripcion: "Laptop 15.6\" Intel Core i7, 16GB RAM, 512GB SSD", categoriaId: categorias[0].id, usuarioId: admin.id },
    { nombre: "Mouse Logitech MX", precio: 89.99, stock: 50, descripcion: "Mouse inalámbrico ergonómico con sensor de precisión", categoriaId: categorias[0].id, usuarioId: admin.id },
    { nombre: "Teclado Mecánico RGB", precio: 149.99, stock: 30, descripcion: "Teclado mecánico con retroiluminación RGB y switches Blue", categoriaId: categorias[0].id, usuarioId: admin.id },
    { nombre: "Monitor Samsung 27\"", precio: 1299.99, stock: 8, descripcion: "Monitor 4K UHD 27 pulgadas, panel IPS", categoriaId: categorias[0].id, usuarioId: admin.id },
    { nombre: "Camiseta Polo", precio: 45.00, stock: 100, descripcion: "Camiseta polo algodón 100%, varios colores", categoriaId: categorias[1].id, usuarioId: admin.id },
    { nombre: "Jeans Clásicos", precio: 79.99, stock: 40, descripcion: "Jeans clásicos talla regular, denim premium", categoriaId: categorias[1].id, usuarioId: admin.id },
    { nombre: "Chaqueta Impermeable", precio: 199.99, stock: 20, descripcion: "Chaqueta deportiva impermeable con capucha", categoriaId: categorias[1].id, usuarioId: admin.id },
    { nombre: "Arroz Premium 5kg", precio: 25.50, stock: 200, descripcion: "Arroz grano largo, empaque de 5 kilogramos", categoriaId: categorias[2].id, usuarioId: admin.id },
    { nombre: "Aceite de Oliva Extra Virgen", precio: 32.99, stock: 75, descripcion: "Aceite de oliva extra virgen, 500ml", categoriaId: categorias[2].id, usuarioId: admin.id },
    { nombre: "Café Colombiano 1kg", precio: 42.00, stock: 60, descripcion: "Café tueste medio, grano entero, origen Colombia", categoriaId: categorias[2].id, usuarioId: admin.id },
    { nombre: "Taladro Bosch", precio: 349.99, stock: 12, descripcion: "Taladro inalámbrico 18V con 2 baterías", categoriaId: categorias[3].id, usuarioId: admin.id },
    { nombre: "Juego de Llaves Allen", precio: 29.99, stock: 45, descripcion: "Set de 9 llaves Allen métricas con estuche", categoriaId: categorias[3].id, usuarioId: admin.id },
    { nombre: "Balón de Fútbol Adidas", precio: 59.99, stock: 35, descripcion: "Balón de fútbol tamaño oficial, panel termosellado", categoriaId: categorias[4].id, usuarioId: admin.id },
    { nombre: "Mancuernas 10kg", precio: 89.99, stock: 25, descripcion: "Par de mancuernas de 10kg recubiertas de vinilo", categoriaId: categorias[4].id, usuarioId: admin.id },
    { nombre: "Yoga Mat Premium", precio: 39.99, stock: 55, descripcion: "Esterilla de yoga antideslizante 6mm", categoriaId: categorias[4].id, usuarioId: admin.id },
  ];

  for (const prod of productosData) {
    const existing = await prisma.producto.findFirst({ where: { nombre: prod.nombre } });
    if (!existing) {
      await prisma.producto.create({ data: prod });
      console.log(`✅ Producto: ${prod.nombre} ($${prod.precio})`);
    } else {
      console.log(`ℹ️ Producto ya existe: ${prod.nombre}`);
    }
  }

  console.log("\n🎉 Seed completado exitosamente!");
  console.log("\n📋 Usuarios de prueba:");
  console.log("   Admin:   admin@inventario.com / 123456");
  console.log("   Cliente: cliente@test.com / 123456");
}

main()
  .catch((e) => {
    console.error("❌ Error en seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
