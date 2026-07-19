"""
Configuracion de tests Appium para Flutter (Android).
Ejecutar con: pytest tests/ -v --html=report.html

Pre-requisitos:
1. Instalar Appium: npm install -g appium
2. Instalar driver Flutter: appium driver install --source=npm appium-flutter-driver
3. Instalar dependencias Python: pip install -r requirements.txt
4. Tener Android Emulator corriendo o dispositivo conectado
5. Construir APK: cd ../../inventario_qa_app && flutter build apk --debug
"""

import pytest
from appium import webdriver
from appium.options.android import UiAutomator2Options
from appium.webdriver.appium_service import AppiumService
import os

# Configuracion del servidor Appium
APPIUM_HOST = "http://localhost:4723"

# Ruta al APK (ajustar segun donde se genere)
APK_PATH = os.path.abspath(
    os.path.join(
        os.path.dirname(__file__),
        "..",
        "..",
        "inventario_qa_app",
        "build",
        "app",
        "outputs",
        "flutter-apk",
        "app-debug.apk",
    )
)

# Credenciales de prueba
ADMIN_EMAIL = "admin@inventario.com"
ADMIN_PASSWORD = "123456"
CLIENTE_EMAIL = "cliente@test.com"
CLIENTE_PASSWORD = "123456"


@pytest.fixture(scope="session")
def appium_service():
    """Inicia el servidor Appium."""
    service = AppiumService()
    service.start(
        args=["--address", "127.0.0.1", "--port", "4723"],
        timeout_ms=20000,
    )
    yield service
    service.stop()


@pytest.fixture(scope="function")
def driver(appium_service):
    """Crea una sesion de Appium para cada test."""
    options = UiAutomator2Options()
    options.platform_name = "Android"
    options.platform_version = "13"
    options.device_name = "Pixel_7_API_33"
    options.app = APK_PATH
    options.automation_name = "Flutter"
    options.no_reset = False
    options.new_command_timeout = 300

    _driver = webdriver.Remote(
        command_executor=APPIUM_HOST,
        options=options,
    )
    _driver.implicitly_wait(10)

    yield _driver

    _driver.quit()


@pytest.fixture(scope="session")
def api_base_url():
    """URL base del API backend."""
    return "http://10.0.2.2:3000/api"


def pytest_configure(config):
    """Configura markers personalizados."""
    config.addinivalue_line("markers", "smoke: Tests basicos de smoke")
    config.addinivalue_line("markers", "auth: Tests de autenticacion")
    config.addinivalue_line("markers", "productos: Tests de productos")
    config.addinivalue_line("markers", "categorias: Tests de categorias")
