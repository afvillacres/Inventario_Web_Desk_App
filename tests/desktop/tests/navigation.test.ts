const DESKTOP_URL = "http://localhost:5174";

describe("Navegacion y Rutas - Electron Desktop", () => {
  it("deberia redirigir de / a /login o /dashboard segun auth", async () => {
    await browser.url(`${DESKTOP_URL}/#/`);
    await browser.waitUntil(
      async () => {
        const url = await browser.getUrl();
        return url.includes("/login") || url.includes("/dashboard") || url.includes("/catalogo");
      },
      { timeout: 10000 }
    );

    const currentUrl = await browser.getUrl();
    const isValid = currentUrl.includes("/login") || currentUrl.includes("/dashboard") || currentUrl.includes("/catalogo");
    expect(isValid).toBe(true);
  });

  it("deberia mostrar 404 para ruta inexistente", async () => {
    await browser.url(`${DESKTOP_URL}/#/ruta-inexistente-12345`);
    await browser.pause(2000);

    const pageContent = await browser.getPageSource();
    const has404 =
      pageContent.includes("404") ||
      pageContent.includes("no encontrada") ||
      pageContent.includes("No se encontro") ||
      pageContent.includes("Pagina no encontrada");
    expect(has404).toBe(true);
  });

  it("deberia proteger /dashboard sin autenticacion", async () => {
    await browser.url(`${DESKTOP_URL}/#/dashboard`);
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
    await browser.url(`${DESKTOP_URL}/#/catalogo`);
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
});
