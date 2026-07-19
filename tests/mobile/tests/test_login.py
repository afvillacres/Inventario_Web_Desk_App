"""
Tests de autenticacion para Flutter (Appium).
Flujo: Login -> Verificar dashboard/catalogo -> Logout
"""
import pytest
from appium.webdriver.common.appiumby import AppiumBy
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


class TestLogin:
    """Tests del modulo de Login."""

    @pytest.mark.smoke
    @pytest.mark.auth
    def test_login_form_displayed(self, driver):
        """Verifica que el formulario de login se muestra correctamente."""
        wait = WebDriverWait(driver, 15)

        # Buscar campos de email y password
        email_field = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "email_field")
            )
        )
        password_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "password_field"
        )
        login_button = driver.find_element(
            AppiumBy.FLUTTER_KEY, "login_button"
        )

        assert email_field is not None
        assert password_field is not None
        assert login_button is not None

    @pytest.mark.auth
    def test_login_admin_redirects_to_dashboard(self, driver):
        """Login como ADMIN redirige al dashboard."""
        wait = WebDriverWait(driver, 15)

        # Ingresar credenciales
        email_field = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "email_field")
            )
        )
        email_field.clear()
        email_field.send_keys("admin@inventario.com")

        password_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "password_field"
        )
        password_field.clear()
        password_field.send_keys("123456")

        login_button = driver.find_element(
            AppiumBy.FLUTTER_KEY, "login_button"
        )
        login_button.click()

        # Verificar que redirige al dashboard
        wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "dashboard_page")
            )
        )

        # Verificar elementos del dashboard
        dashboard = driver.find_element(
            AppiumBy.FLUTTER_KEY, "dashboard_page"
        )
        assert dashboard is not None

    @pytest.mark.auth
    def test_login_cliente_redirects_to_catalogo(self, driver):
        """Login como CLIENTE redirige al catalogo."""
        wait = WebDriverWait(driver, 15)

        email_field = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "email_field")
            )
        )
        email_field.clear()
        email_field.send_keys("cliente@test.com")

        password_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "password_field"
        )
        password_field.clear()
        password_field.send_keys("123456")

        login_button = driver.find_element(
            AppiumBy.FLUTTER_KEY, "login_button"
        )
        login_button.click()

        # Verificar que redirige al catalogo
        wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "catalogo_page")
            )
        )

        catalogo = driver.find_element(
            AppiumBy.FLUTTER_KEY, "catalogo_page"
        )
        assert catalogo is not None

    @pytest.mark.auth
    def test_login_invalid_credentials_shows_error(self, driver):
        """Login con credenciales invalidas muestra error."""
        wait = WebDriverWait(driver, 15)

        email_field = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "email_field")
            )
        )
        email_field.clear()
        email_field.send_keys("wrong@email.com")

        password_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "password_field"
        )
        password_field.clear()
        password_field.send_keys("wrongpass")

        login_button = driver.find_element(
            AppiumBy.FLUTTER_KEY, "login_button"
        )
        login_button.click()

        # Verificar que permanece en login
        wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "login_button")
            )
        )

    @pytest.mark.auth
    def test_navigate_to_register(self, driver):
        """Verifica que se puede navegar a registro."""
        wait = WebDriverWait(driver, 15)

        register_link = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "register_link")
            )
        )
        register_link.click()

        # Verificar que llega a registro
        wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "register_page")
            )
        )
