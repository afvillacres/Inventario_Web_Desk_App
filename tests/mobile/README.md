# Tests Mobile (Flutter + Appium)

## Prerequisitos

1. **Appium Server** instalado globalmente:
   ```bash
   npm install -g appium
   ```

2. **Driver Flutter** instalado:
   ```bash
   appium driver install --source=npm appium-flutter-driver
   ```

3. **Python 3.8+** con dependencias:
   ```bash
   cd tests/mobile
   pip install -r requirements.txt
   ```

4. **Android Emulator** configurado o dispositivo fisico conectado:
   ```bash
   adb devices
   ```

5. **APK de Flutter** construido:
   ```bash
   cd inventario_qa_app
   flutter build apk --debug
   ```

## Ejecucion

```bash
# Ejecutar todos los tests
cd tests/mobile
pytest tests/ -v

# Ejecutar solo tests de smoke
pytest tests/ -v -m smoke

# Ejecutar solo tests de autenticacion
pytest tests/ -v -m auth

# Ejecutar solo tests de productos
pytest tests/ -v -m productos

# Ejecutar con reporte HTML
pytest tests/ -v --html=report.html

# Ejecutar un test especifico
pytest tests/test_login.py::TestLogin::test_login_admin_redirects_to_dashboard -v
```

## Estructura de Tests

```
tests/mobile/
├── conftest.py           # Configuracion de Appium y fixtures
├── requirements.txt      # Dependencias Python
├── README.md            # Este archivo
└── tests/
    ├── test_login.py    # Tests de login
    ├── test_register.py # Tests de registro
    ├── test_productos.py # Tests de CRUD productos
    ├── test_categorias.py # Tests de categorias
    └── test_sync.py     # Tests de sincronizacion real-time
```

## Capabilities de Appium

| Capability | Valor |
|------------|-------|
| platformName | Android |
| platformVersion | 13 |
| deviceName | Pixel_7_API_33 |
| automationName | Flutter |
| app | build/app/outputs/flutter-apk/app-debug.apk |

## Troubleshooting

- **Flutter driver no encontrado**: Verificar que `appium-flutter-driver` esta instalado
- **APK no encontrado**: Ejecutar `flutter build apk --debug` primero
- **Emulador no detectado**: Verificar con `adb devices`
- **Puerto ocupado**: Cambiar APPIUM_HOST en conftest.py
