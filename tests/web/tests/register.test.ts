const BASE_URL = "http://localhost:5173";

describe("Registro - React Web", () => {
  beforeEach(async () => {
    await browser.url(`${BASE_URL}/register`);
    await browser.pause(2000);
  });

  it("deberia mostrar el formulario de registro", async () => {
    const nameInput = await $('input[name="nombre"], input[placeholder*="nombre" i]');
    const emailInput = await $('input[type="email"], input[name="email"], input[placeholder*="email" i]');
    const passwordInput = await $('input[type="password"]');
    const submitButton = await $('button[type="submit"]');

    await expect(nameInput).toBeDisplayed();
    await expect(emailInput).toBeDisplayed();
    await expect(passwordInput).toBeDisplayed();
    await expect(submitButton).toBeDisplayed();
  });

  it("deberia registrar un nuevo usuario y redirigir a login", async () => {
    const timestamp = Date.now();
    const testEmail = `test${timestamp}@test.com`;

    const nameInput = await $('input[name="nombre"], input[placeholder*="nombre" i]');
    const emailInput = await $('input[type="email"], input[name="email"], input[placeholder*="email" i]');
    const passwordInputs = await $$('input[type="password"]');

    await nameInput.setValue("Usuario Test");
    await emailInput.setValue(testEmail);

    if (passwordInputs.length >= 2) {
      await passwordInputs[0].setValue("123456");
      await passwordInputs[1].setValue("123456");
    } else {
      await passwordInputs[0].setValue("123456");
    }

    const submitButton = await $('button[type="submit"]');
    await submitButton.click();

    await browser.waitUntil(
      async () => {
        const url = await browser.getUrl();
        return url.includes("/login");
      },
      { timeout: 10000, timeoutMsg: "No redirige a login despues de registro" }
    );

    const currentUrl = await browser.getUrl();
    expect(currentUrl).toContain("/login");
  });

  it("deberia mostrar error si las contrasenas no coinciden", async () => {
    const nameInput = await $('input[name="nombre"], input[placeholder*="nombre" i]');
    const emailInput = await $('input[type="email"], input[name="email"], input[placeholder*="email" i]');
    const passwordInputs = await $$('input[type="password"]');

    await nameInput.setValue("Test User");
    await emailInput.setValue("nomatch@test.com");

    if (passwordInputs.length >= 2) {
      await passwordInputs[0].setValue("123456");
      await passwordInputs[1].setValue("different");
    }

    const submitButton = await $('button[type="submit"]');
    await submitButton.click();

    await browser.pause(1000);
    const pageContent = await browser.getPageSource();
    const hasError =
      pageContent.includes("error") ||
      pageContent.includes("no coinciden") ||
      pageContent.includes("different");
    expect(hasError).toBe(true);
  });

  it("deberia tener link a login", async () => {
    const loginLink = await $('a[href="/login"], a[href*="login"]');
    const isDisplayed = await loginLink.isExisting();
    expect(isDisplayed).toBe(true);
  });
});
