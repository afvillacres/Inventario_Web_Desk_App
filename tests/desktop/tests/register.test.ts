const DESKTOP_URL = "http://localhost:5174";

describe("Registro - Electron Desktop", () => {
  beforeEach(async () => {
    await browser.url(`${DESKTOP_URL}/#/register`);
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

  it("deberia registrar usuario y redirigir a login", async () => {
    const timestamp = Date.now();
    const testEmail = `desktop-test${timestamp}@test.com`;

    const nameInput = await $('input[name="nombre"], input[placeholder*="nombre" i]');
    const emailInput = await $('input[type="email"], input[name="email"], input[placeholder*="email" i]');
    const passwordInputs = await $$('input[type="password"]');

    await nameInput.setValue("Desktop Test User");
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
});
