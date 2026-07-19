const BASE_URL = "http://localhost:5173";

describe("Navegacion y Rutas - React Web", () => {
  it("deberia redirigir de / a /login", async () => {
    await browser.url(`${BASE_URL}/`);
    await browser.waitUntil(
      async () => {
        const url = await browser.getUrl();
        return url.includes("/login");
      },
      { timeout: 10000 }
    );

    const currentUrl = await browser.getUrl();
    expect(currentUrl).toContain("/login");
  });

  it("deberia mostrar 404 para ruta inexistente", async () => {
    await browser.url(`${BASE_URL}/ruta-inexistente-12345`);
    await browser.pause(2000);

    const pageContent = await browser.getPageSource();
    const has404 =
      pageContent.includes("404") ||
      pageContent.includes("no encontrada") ||
      pageContent.includes("NotFound");
    expect(has404).toBe(true);
  });

  it("deberia proteger /dashboard sin autenticacion", async () => {
    await browser.url(`${BASE_URL}/dashboard`);
    await browser.waitUntil(
      async () => {
        const url = await browser.getUrl();
        return url.includes("/login");
      },
      { timeout: 10000, timeoutMsg: "No redirige a login al acceder a /dashboard sin auth" }
    );

    const currentUrl = await browser.getUrl();
    expect(currentUrl).toContain("/login");
  });

  it("deberia proteger /catalogo sin autenticacion", async () => {
    await browser.url(`${BASE_URL}/catalogo`);
    await browser.waitUntil(
      async () => {
        const url = await browser.getUrl();
        return url.includes("/login");
      },
      { timeout: 10000, timeoutMsg: "No redirige a login al acceder a /catalogo sin auth" }
    );

    const currentUrl = await browser.getUrl();
    expect(currentUrl).toContain("/login");
  });

  it("deberia tener titulo de pagina correcto", async () => {
    await browser.url(`${BASE_URL}/login`);
    await browser.waitUntil(
      async () => (await browser.getTitle()).length > 0,
      { timeout: 5000 }
    );
    const title = await browser.getTitle();
    expect(title.length).toBeGreaterThan(0);
  });
});
