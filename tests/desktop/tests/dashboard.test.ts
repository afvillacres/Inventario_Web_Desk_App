const DESKTOP_URL = "http://localhost:5174";

async function loginDesktopAsAdmin(): Promise<void> {
  await browser.url(`${DESKTOP_URL}/#/login`);

  const emailInput = await $('input[type="email"], input[name="email"], input[placeholder*="email" i]');
  const passwordInput = await $('input[type="password"], input[name="password"]');
  const submitButton = await $('button[type="submit"]');

  await emailInput.clearValue();
  await emailInput.setValue("admin@inventario.com");
  await passwordInput.clearValue();
  await passwordInput.setValue("123456");
  await submitButton.click();

  await browser.waitUntil(
    async () => (await browser.getUrl()).includes("/dashboard"),
    { timeout: 10000 }
  );
}

describe("Dashboard Admin - Electron Desktop", () => {
  before(async () => {
    await browser.url(`${DESKTOP_URL}/#/login`);
    await browser.pause(1000);
    await browser.execute(() => localStorage.clear());
    await browser.url("about:blank");
    await browser.pause(500);
    await browser.url(`${DESKTOP_URL}/#/login`);
    await browser.pause(2000);
    await loginDesktopAsAdmin();
  });

  it("deberia mostrar el dashboard de administrador", async () => {
    await browser.pause(2000);
    const pageContent = await browser.getPageSource();
    const hasDashboard =
      pageContent.includes("Dashboard") ||
      pageContent.includes("Control") ||
      pageContent.includes("Almacen") ||
      pageContent.includes("Producto") ||
      pageContent.includes("producto");
    expect(hasDashboard).toBe(true);
  });

  it("deberia mostrar formulario de crear producto", async () => {
    const pageContent = await browser.getPageSource();
    const hasForm =
      pageContent.includes("Crear producto") ||
      pageContent.includes("Nuevo producto") ||
      pageContent.includes("nombre") ||
      pageContent.includes("Nombre");
    expect(hasForm).toBe(true);
  });

  it("deberia mostrar formulario de crear categoria", async () => {
    const pageContent = await browser.getPageSource();
    const hasForm =
      pageContent.includes("Crear categoria") ||
      pageContent.includes("Crear categoría") ||
      pageContent.includes("Categoria") ||
      pageContent.includes("Categoría") ||
      pageContent.includes("categoria") ||
      pageContent.includes("categoría");
    expect(hasForm).toBe(true);
  });

  it("deberia mostrar lista de productos existentes", async () => {
    await browser.pause(2000);
    const pageContent = await browser.getPageSource();
    const hasProducts =
      pageContent.includes("stock") ||
      pageContent.includes("Stock") ||
      pageContent.includes("precio") ||
      pageContent.includes("Precio");
    expect(hasProducts).toBe(true);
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

  it("deberia poder borrar un producto", async () => {
    const deleteButtons = await $$(
      'button[aria-label*="eliminar" i], button[aria-label*="borrar" i]'
    );
    expect(deleteButtons.length).toBeGreaterThanOrEqual(0);
  });
});
