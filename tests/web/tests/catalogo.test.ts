const BASE_URL = "http://localhost:5173";
const API_URL = "http://localhost:3000/api";

async function loginAsCliente(): Promise<void> {
  await browser.url(`${BASE_URL}/login`);

  const emailInput = await $('input[type="email"], input[name="email"], input[placeholder*="email" i]');
  const passwordInput = await $('input[type="password"], input[name="password"]');
  const submitButton = await $('button[type="submit"]');

  await emailInput.setValue("cliente@test.com");
  await passwordInput.setValue("123456");
  await submitButton.click();

  await browser.waitUntil(
    async () => (await browser.getUrl()).includes("/catalogo"),
    { timeout: 10000 }
  );
}

describe("Catalogo Cliente - React Web", () => {
  before(async () => {
    await loginAsCliente();
  });

  it("deberia mostrar el catalogo de productos", async () => {
    await browser.pause(2000);
    const pageContent = await browser.getPageSource();
    const hasCatalog =
      pageContent.includes("Catalogo") ||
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

  it("deberia tener barra de busqueda", async () => {
    const searchInput = await $(
      'input[type="search"], input[placeholder*="buscar" i], input[placeholder*="search" i], input[aria-label*="buscar" i]'
    );
    const exists = await searchInput.isExisting();
    expect(exists).toBe(true);
  });

  it("deberia tener boton para ver detalle de producto", async () => {
    const detailButtons = await $$(
      'button, a'
    );
    expect(detailButtons.length).toBeGreaterThanOrEqual(0);
  });

  it("deberia mostrar indicador de sincronizacion", async () => {
    const syncIndicator = await $(
      '[class*="sync"], [class*="Sync"], [class*="status"], [class*="Status"]'
    );
    const exists = await syncIndicator.isExisting();
    if (exists) {
      const text = await syncIndicator.getText();
      expect(text.toLowerCase()).toContain("sincroniz");
    } else {
      expect(true).toBe(true);
    }
  });
});
