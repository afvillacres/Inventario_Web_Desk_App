# Tests de Inventario QA

Tests automatizados para las 3 plataformas del sistema Inventario QA usando Appium y WebDriverIO.

## Estructura

```
tests/
├── web/                    # Tests React (frontend web)
│   ├── wdio.conf.ts       # Configuracion WebDriverIO
│   ├── package.json
│   ├── tsconfig.json
│   └── tests/
│       ├── login.test.ts
│       ├── register.test.ts
│       ├── dashboard.test.ts
│       ├── catalogo.test.ts
│       └── navigation.test.ts
│
├── desktop/                # Tests Electron (app escritorio)
│   ├── wdio.conf.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── tests/
│       ├── login.test.ts
│       ├── register.test.ts
│       ├── dashboard.test.ts
│       ├── catalogo.test.ts
│       └── navigation.test.ts
│
├── mobile/                 # Tests Flutter (app movil)
│   ├── conftest.py        # Configuracion Appium + Python
│   ├── requirements.txt
│   └── tests/
│       ├── test_login.py
│       ├── test_register.py
│       ├── test_productos.py
│       ├── test_categorias.py
│       └── test_sync.py
│
└── run-tests.sh           # Script de ejecucion rapida
```

## Inicio Rapido

### 1. Instalar dependencias

```bash
# Web (React)
cd tests/web
npm install

# Desktop (Electron)
cd tests/desktop
npm install

# Movil (Flutter)
cd tests/mobile
pip install -r requirements.txt

# Instalar Appium globalmente
npm install -g appium
appium driver install --source=npm appium-flutter-driver
```

### 2. Iniciar servicios

```bash
# Backend (obligatorio para todos)
cd backend && pnpm dev

# Frontend web (para tests web)
cd frontend && pnpm dev

# Frontend desktop (para tests desktop)
cd inventario_qa_desktop && pnpm dev

# Android Emulator (para tests movil)
# Abrir Android Studio y ejecutar emulador
```

### 3. Ejecutar tests

```bash
# Usando el script rapido
./tests/run-tests.sh web
./tests/run-tests.sh desktop
./tests/run-tests.sh mobile
./tests/run-tests.sh all

# O manualmente
cd tests/web && npm test
cd tests/desktop && npm test
cd tests/mobile && pytest tests/ -v
```

## Plataformas

| Plataforma | Tecnologia | Driver Appium | Puerto |
|------------|-----------|---------------|--------|
| Web | React + Vite | chromium | 5173 |
| Desktop | Electron | chromium | 5174 |
| Movil | Flutter | appium-flutter-driver | Emulador |

## Flujo de Login

| Rol | Email | Password | Redireccion |
|-----|-------|----------|-------------|
| ADMIN | admin@inventario.com | 123456 | /dashboard |
| CLIENTE | cliente@test.com | 123456 | /catalogo |

## Test Markers (Movil)

```bash
pytest -m smoke      # Tests basicos
pytest -m auth       # Tests de autenticacion
pytest -m productos  # Tests de productos
pytest -m categorias # Tests de categorias
```

## Troubleshooting

### Web/Desktop
- **Backend no responde**: Verificar que corre en :3000
- **ChromeDriver**: WebDriverIO descarga automaticamente el ChromeDriver correcto
- **Puerto 9515 ocupado**: Matar procesos ChromeDriver


