const http = require("http");

function login(email, password) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ email, password });
    const req = http.request(
      {
        hostname: "localhost",
        port: 3000,
        path: "/api/auth/login",
        method: "POST",
        headers: { "Content-Type": "application/json", "Content-Length": data.length },
      },
      (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => resolve(JSON.parse(body)));
      }
    );
    req.on("error", reject);
    req.write(data);
    req.end();
  });
}

async function main() {
  console.log("=== Login Admin ===");
  const admin = await login("admin@inventario.com", "123456");
  console.log(admin.token ? `OK: ${admin.usuario.nombre} (${admin.usuario.rol})` : `FAIL: ${admin.error}`);

  console.log("\n=== Login Cliente ===");
  const cliente = await login("cliente@test.com", "123456");
  console.log(cliente.token ? `OK: ${cliente.usuario.nombre} (${cliente.usuario.rol})` : `FAIL: ${cliente.error}`);

  console.log("\n=== Productos ===");
  const prods = await new Promise((resolve, reject) => {
    http.get("http://localhost:3000/api/productos", (res) => {
      let body = "";
      res.on("data", (c) => (body += c));
      res.on("end", () => resolve(JSON.parse(body)));
    }).on("error", reject);
  });
  console.log(`Total productos: ${Array.isArray(prods) ? prods.length : prods.error}`);
}

main();
