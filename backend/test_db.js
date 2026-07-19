const { Client } = require("pg");

async function main() {
  const c = new Client({
    host: "localhost",
    port: 5432,
    user: "postgres",
    password: "1234as",
  });
  try {
    await c.connect();
    console.log("CONNECTED OK");

    const res = await c.query(
      "SELECT datname FROM pg_database WHERE datname = 'inventario_db'"
    );
    if (res.rows.length === 0) {
      console.log("DB inventario_db NO existe, creando...");
      await c.query("CREATE DATABASE inventario_db");
      console.log("DB creada!");
    } else {
      console.log("DB inventario_db existe");
    }
    await c.end();
  } catch (e) {
    console.log("Failed: " + e.message);
  }
}

main();
