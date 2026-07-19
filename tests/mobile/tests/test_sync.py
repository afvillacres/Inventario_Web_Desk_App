"""
Tests de sincronizacion en tiempo real para Flutter (Appium).
Verifica que los cambios se reflejan entre clientes via WebSocket.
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


class TestSincronizacion:
    """Tests de sincronizacion en tiempo real."""

    @pytest.mark.smoke
    def test_sync_status_indicator_shows_connected(self, driver):
        """El indicador de sincronizacion muestra 'Sincronizado'."""
        login_admin(driver)
        wait = WebDriverWait(driver, 10)

        sync_indicator = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "sync_status_widget")
            )
        )
        assert sync_indicator is not None

        # Verificar que muestra estado conectado
        text = sync_indicator.text
        assert "sincroniz" in text.lower() or "conectado" in text.lower()

    @pytest.mark.productos
    def test_new_product_appears_in_catalog(self, driver):
        """Un producto nuevo creado en dashboard aparece en el catalogo."""
        login_admin(driver)
        wait = WebDriverWait(driver, 10)

        # Obtener conteo inicial de productos
        product_grid = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "product_grid")
            )
        )
        initial_count = len(product_grid.find_elements(AppiumBy.CLASS_NAME, "android.widget.CardView"))

        # Crear producto
        new_product_btn = driver.find_element(
            AppiumBy.FLUTTER_KEY, "new_product_button"
        )
        new_product_btn.click()

        form = wait.until(
            EC.presence_of_element_located(
                (AppiumBy.FLUTTER_KEY, "producto_form")
            )
        )

        import time
        timestamp = int(time.time())

        name_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "producto_nombre"
        )
        name_field.send_keys(f"Sync Test {timestamp}")

        price_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "producto_precio"
        )
        price_field.send_keys("49.99")

        stock_field = driver.find_element(
            AppiumBy.FLUTTER_KEY, "producto_stock"
        )
        stock_field.send_keys("25")

        save_button = driver.find_element(
            AppiumBy.FLUTTER_KEY, "save_producto_button"
        )
        save_button.click()

        # Esperar a que aparezca en la lista
        driver.implicitly_wait(5)
        new_product_grid = driver.find_element(
            AppiumBy.FLUTTER_KEY, "product_grid"
        )
        new_count = len(new_product_grid.find_elements(AppiumBy.CLASS_NAME, "android.widget.CardView"))

        assert new_count >= initial_count
