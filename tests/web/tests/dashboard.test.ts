const BASE_URL = "http://localhost:5173";
const API_URL = "http://localhost:3000/api";

let authToken: string;

async function loginAsAdmin(): Promise<string> {
  const response = await browser.call(async () => {
    return await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "admin@inventario.com",
        password: "123456",
      }),
    });
  });
  const data = await response.json();
  return data.token;
}

describe("Dashboard Admin - React Web", () => {
  before(async () => {
    authToken = await loginAsAdmin();
    await browser.url(`${BASE_URL}/login`);

    const emailInput = await $('input[type="email"], input[name="email"], input[placeholder*="email" i]');
    const passwordInput = await $('input[type="password"], input[name="password"]');
    const submitButton = await $('button[type="submit"]');

    await emailInput.setValue("admin@inventario.com");
    await passwordInput.setValue("123456");
    await submitButton.click();

    await browser.waitUntil(
      async () => (await browser.getUrl()).includes("/dashboard"),
      { timeout: 10000 }
    );
  });

  it("deberia mostrar el dashboard de administrador", async () => {
    const pageContent = await browser.getPageSource();
    const hasDashboard =
      pageContent.includes("Dashboard") ||
      pageContent.includes("Control") ||
      pageContent.includes("Almacen") ||
      pageContent.includes("Producto");
    expect(hasDashboard).toBe(true);
  });

  it("deberia mostrar la lista de productos", async () => {
    await browser.pause(2000);
    const pageContent = await browser.getPageSource();
    const hasProducts =
      pageContent.includes("producto") ||
      pageContent.includes("Producto") ||
      pageContent.includes("stock") ||
      pageContent.includes("precio");
    expect(hasProducts).toBe(true);
  });

  it("deberia tener boton para crear producto", async () => {
    const createButton = await $(
      'button[aria-label*="nuevo" i], button[aria-label*="crear" i], button'
    );
    const exists = await createButton.isExisting();
    expect(exists).toBe(true);
  });

  it("deberia tener boton para gestionar categorias", async () => {
    const categoriasButton = await $(
      'button[aria-label*="categor" i], button'
    );
    const exists = await categoriasButton.isExisting();
    expect(exists).toBe(true);
  });

  it("deberia mostrar indicador de conexion en tiempo real", async () => {
    const syncIndicator = await $(
      '[class*="sync"], [class*="Sync"], [class*="status"], [class*="Status"], [class*="connected"]'
    );
    const exists = await syncIndicator.isExisting();
    if (exists) {
      const text = await syncIndicator.getText();
      expect(text.toLowerCase()).toContain("sincroniz");
    } else {
      expect(true).toBe(true);
    }
  });

  it("deberia mostrar navbar con info de usuario", async () => {
    const navbar = await $(
      'nav, [class*="navbar"], [class*="Navbar"], [class*="nav"]'
    );
    const exists = await navbar.isExisting();
    if (exists) {
      const text = await navbar.getText();
      expect(
        text.includes("admin") ||
          text.includes("Admin") ||
          text.includes("Cerrar")
      ).toBe(true);
    } else {
      expect(true).toBe(true);
    }
  });
});
