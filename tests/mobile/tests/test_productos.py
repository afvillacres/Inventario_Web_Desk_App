"""
Tests de productos para Flutter (Appium).
Flujo: Login Admin -> CRUD productos -> Verificar sincronizacion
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


class TestProductos:
    """Tests del modulo de Productos."""

    @pytest.mark.productos
    def test_dashboard_shows_product_list(self, driver):
        """El dashboard muestra la lista de productos."""
        login_admin(driver)
        wait = WebDriverWait(driver, 10)

        product_list = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "product_grid")
            )
        )
        assert product_list is not None

    @pytest.mark.productos
    def test_create_product(self, driver):
        """Crea un nuevo producto desde el dashboard."""
        login_admin(driver)
        wait = WebDriverWait(driver, 10)

        # Buscar boton de nuevo producto
        new_product_btn = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "new_product_button")
            )
        )
        new_product_btn.click()

        # Esperar formulario
        form = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "producto_form")
            )
        )
        assert form is not None

        # Llenar formulario
        name_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "producto_nombre"
        )
        name_field.send_keys("Test Product Appium")

        price_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "producto_precio"
        )
        price_field.send_keys("99.99")

        stock_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "producto_stock"
        )
        stock_field.send_keys("50")

        # Guardar
        save_button = driver.find_element(
            AppiumBy.FLUTTER_KEY, "save_producto_button"
        )
        save_button.click()

        # Verificar que aparece en la lista
        wait.until(
            EC.presence_of_element_located(
                (AppiumBy.XPATH, '//flutter-text[contains(@text,"Test Product Appium")]')
            )
        )

    @pytest.mark.productos
    def test_search_products(self, driver):
        """Busca productos por nombre."""
        login_admin(driver)
        wait = WebDriverWait(driver, 10)

        search_field = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "search_field")
            )
        )
        search_field.send_keys("Test")

        # Verificar que se filtra
        wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "product_grid")
            )
        )

    @pytest.mark.productos
    def test_view_product_detail(self, driver):
        """Ver el detalle de un producto."""
        login_admin(driver)
        wait = WebDriverWait(driver, 10)

        # Buscar primer producto
        product_card = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "product_card_0")
            )
        )
        product_card.click()

        # Verificar detalle
        detail = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "product_detail")
            )
        )
        assert detail is not None
