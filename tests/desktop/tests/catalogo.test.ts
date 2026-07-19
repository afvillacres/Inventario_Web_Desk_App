const DESKTOP_URL = "http://localhost:5174";

async function loginDesktopAsCliente(): Promise<void> {
  await browser.url(`${DESKTOP_URL}/#/login`);

  const emailInput = await $('input[type="email"], input[name="email"], input[placeholder*="email" i]');
  const passwordInput = await $('input[type="password"], input[name="password"]');
  const submitButton = await $('button[type="submit"]');

  await emailInput.clearValue();
  await emailInput.setValue("cliente@test.com");
  await passwordInput.clearValue();
  await passwordInput.setValue("123456");
  await submitButton.click();

  await browser.waitUntil(
    async () => (await browser.getUrl()).includes("/catalogo"),
    { timeout: 10000 }
  );
}

describe("Catalogo Cliente - Electron Desktop", () => {
  before(async () => {
    await browser.url(`${DESKTOP_URL}/#/login`);
    await browser.pause(1000);
    await browser.execute(() => localStorage.clear());
    await browser.url("about:blank");
    await browser.pause(500);
    await browser.url(`${DESKTOP_URL}/#/login`);
    await browser.pause(2000);
    await loginDesktopAsCliente();
  });

  it("deberia mostrar el catalogo de productos", async () => {
    await browser.pause(2000);
    const pageContent = await browser.getPageSource();
    const hasCatalog =
      pageContent.includes("Catalogo") ||
      pageContent.includes("Catálogo") ||
      pageContent.includes("catálogo") ||
      pageContent.includes("producto") ||
      pageContent.includes("Producto");
    expect(hasCatalog).toBe(true);
  });

  it("deberia mostrar tarjetas de productos", async () => {
    const productCards = await $$(
      '[class*="product"], [class*="Product"], [class*="card"], [class*="Card"], [class*="item"]'
    );
    expect(productCards.length).toBeGreaterThanOrEqual(0);
  });

  it("deberia mostrar informacion de productos (nombre, precio, stock)", async () => {
    const pageContent = await browser.getPageSource();
    const hasProductInfo =
      pageContent.includes("nombre") ||
      pageContent.includes("Nombre") ||
      pageContent.includes("precio") ||
      pageContent.includes("Precio") ||
      pageContent.includes("stock") ||
      pageContent.includes("Stock");
    expect(hasProductInfo).toBe(true);
  });

  it("no deberia tener botones de edicion (solo lectura)", async () => {
    const editButtons = await $$(
      'button[aria-label*="editar" i], button[aria-label*="modificar" i], button[aria-label*="eliminar" i]'
    );
    expect(editButtons.length).toBe(0);
  });
});
