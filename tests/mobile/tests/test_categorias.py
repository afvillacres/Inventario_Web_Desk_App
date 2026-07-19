"""
Tests de categorias para Flutter (Appium).
Flujo: Login Admin -> Gestionar categorias -> Verificar CRUD
"""
import pytest
from appium.webdriver.common.appiumby import AppiumBy
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


def login_admin(driver):
    """Helper: login como ADMIN."""
    wait = WebDriverWait(driver, 15)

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

    wait.until(
        EC.presence_of_element_located(
            (AppiumBy.FLUTTER_KEY, "dashboard_page")
        )
    )


class TestCategorias:
    """Tests del modulo de Categorias."""

    @pytest.mark.categorias
    def test_open_category_manager(self, driver):
        """Abre el gestor de categorias."""
        login_admin(driver)
        wait = WebDriverWait(driver, 10)

        categories_button = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "categories_button")
            )
        )
        categories_button.click()

        # Verificar que se abre el bottom sheet
        sheet = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "category_manager_sheet")
            )
        )
        assert sheet is not None

    @pytest.mark.categorias
    def test_create_category(self, driver):
        """Crea una nueva categoria."""
        login_admin(driver)
        wait = WebDriverWait(driver, 10)

        categories_button = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "categories_button")
            )
        )
        categories_button.click()

        sheet = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "category_manager_sheet")
            )
        )

        import time
        timestamp = int(time.time())

        name_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "category_name_field"
        )
        name_field.send_keys(f"Test Category {timestamp}")

        create_button = driver.find_element(
            AppiumBy.FLUTTER_KEY, "create_category_button"
        )
        create_button.click()

        # Verificar que aparece en la lista
        wait.until(
            EC.presence_of_element_located(
                (AppiumBy.XPATH, f'//flutter-text[contains(@text,"Test Category {timestamp}")]')
            )
        )

    @pytest.mark.categorias
    def test_delete_category(self, driver):
        """Elimina una categoria existente."""
        login_admin(driver)
        wait = WebDriverWait(driver, 10)

        categories_button = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "categories_button")
            )
        )
        categories_button.click()

        sheet = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "category_manager_sheet")
            )
        )

        # Buscar boton de eliminar primera categoria
        delete_button = driver.find_element(
            AppiumBy.FLUTTER_KEY, "delete_category_0"
        )
        delete_button.click()

        # Confirmar eliminacion
        confirm_button = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "confirm_delete_button")
            )
        )
        confirm_button.click()
