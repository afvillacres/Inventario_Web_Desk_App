"""
Tests de registro para Flutter (Appium).
Flujo: Registro -> Verificar redireccion a login
"""
import pytest
from appium.webdriver.common.appiumby import AppiumBy
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


class TestRegister:
    """Tests del modulo de Registro."""

    @pytest.mark.auth
    def test_register_form_displayed(self, driver):
        """Verifica que el formulario de registro se muestra."""
        wait = WebDriverWait(driver, 15)

        # Navegar a registro
        register_link = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "register_link")
            )
        )
        register_link.click()

        # Verificar campos
        name_field = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "nombre_field")
            )
        )
        email_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "email_field"
        )
        password_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "password_field"
        )
        confirm_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "confirm_password_field"
        )
        submit_button = driver.find_element(
            AppiumBy.FLUTTER_KEY, "register_button"
        )

        assert name_field is not None
        assert email_field is not None
        assert password_field is not None
        assert confirm_field is not None
        assert submit_button is not None

    @pytest.mark.auth
    def test_register_new_user(self, driver):
        """Registra un nuevo usuario y redirige a login."""
        wait = WebDriverWait(driver, 15)

        # Navegar a registro
        register_link = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "register_link")
            )
        )
        register_link.click()

        wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "register_page")
            )
        )

        import time
        timestamp = int(time.time())
        test_email = f"movil-test{timestamp}@test.com"

        # Llenar formulario
        name_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "nombre_field"
        )
        name_field.send_keys("Mobile Test User")

        email_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "email_field"
        )
        email_field.send_keys(test_email)

        password_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "password_field"
        )
        password_field.send_keys("123456")

        confirm_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "confirm_password_field"
        )
        confirm_field.send_keys("123456")

        submit_button = driver.find_element(
            AppiumBy.FLUTTER_KEY, "register_button"
        )
        submit_button.click()

        # Verificar redireccion a login
        wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "login_page")
            )
        )
