const BASE_URL = "http://localhost:5173";
const API_URL = "http://localhost:3000/api";

const ADMIN_USER = {
  email: "admin@inventario.com",
  password: "123456",
  nombre: "Admin Test",
};

const CLIENTE_USER = {
  email: "cliente@test.com",
  password: "123456",
  nombre: "Cliente Test",
};

describe("Login - React Web", () => {
  beforeEach(async () => {
    await browser.url(`${BASE_URL}/login`);
    await browser.pause(2000);
  });

  it("deberia mostrar el formulario de login", async () => {
    const emailInput = await $('input[type="email"], input[name="email"], input[placeholder*="email" i]');
    const passwordInput = await $('input[type="password"], input[name="password"]');
    const submitButton = await $('button[type="submit"]');

    await expect(emailInput).toBeDisplayed();
    await expect(passwordInput).toBeDisplayed();
    await expect(submitButton).toBeDisplayed();
  });

  it("deberia mostrar error con credenciales invalidas", async () => {
    const emailInput = await $('input[type="email"], input[name="email"], input[placeholder*="email" i]');
    const passwordInput = await $('input[type="password"], input[name="password"]');
    const submitButton = await $('button[type="submit"]');

    await emailInput.setValue("wrong@email.com");
    await passwordInput.setValue("wrongpass");
    await submitButton.click();

    await browser.waitUntil(
      async () => {
        const url = await browser.getUrl();
        return !url.includes("/login") || (await browser.getPageSource()).includes("error");
      },
      { timeout: 5000 }
    );
  });

  it("deberia login exitoso como ADMIN redirige al dashboard", async () => {
    const emailInput = await $('input[type="email"], input[name="email"], input[placeholder*="email" i]');
    const passwordInput = await $('input[type="password"], input[name="password"]');
    const submitButton = await $('button[type="submit"]');

    await emailInput.setValue(ADMIN_USER.email);
    await passwordInput.setValue(ADMIN_USER.password);
    await submitButton.click();

    await browser.waitUntil(
      async () => {
        const url = await browser.getUrl();
        return url.includes("/dashboard");
      },
      { timeout: 10000, timeoutMsg: "No redirige al dashboard despues de login ADMIN" }
    );

    const currentUrl = await browser.getUrl();
    expect(currentUrl).toContain("/dashboard");
  });

  it("deberia login exitoso como CLIENTE redirige al catalogo", async () => {
    await browser.execute(() => localStorage.clear());
    await browser.url(`${BASE_URL}/login`);
    await browser.pause(1000);

    const emailInput = await $('input[type="email"], input[name="email"], input[placeholder*="email" i]');
    const passwordInput = await $('input[type="password"], input[name="password"]');
    const submitButton = await $('button[type="submit"]');

    await emailInput.setValue(CLIENTE_USER.email);
    await passwordInput.setValue(CLIENTE_USER.password);
    await submitButton.click();

    await browser.waitUntil(
      async () => {
        const url = await browser.getUrl();
        return url.includes("/catalogo");
      },
      { timeout: 10000, timeoutMsg: "No redirige al catalogo despues de login CLIENTE" }
    );

    const currentUrl = await browser.getUrl();
    expect(currentUrl).toContain("/catalogo");
  });

  it("deberia tener link a registro", async () => {
    await browser.execute(() => localStorage.clear());
    await browser.url(`${BASE_URL}/login`);
    await browser.pause(2000);

    const registerLink = await $('a[href="/register"], a[href*="register"]');
    const isDisplayed = await registerLink.isExisting();
    expect(isDisplayed).toBe(true);
  });
});
