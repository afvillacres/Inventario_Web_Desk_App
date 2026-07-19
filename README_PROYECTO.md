# INVENTARIO QA - Sistema de Sincronizacion en Tiempo Real

## Estado del Proyecto

| Fase | Nombre | Estado | Puerto | Tecnologia |
|------|--------|--------|--------|------------|
| 1 | Backend | COMPLETADA | 3000 | Node.js + Express + Socket.IO |
| 2 | Frontend Web | COMPLETADA | 5173 | React + Vite + socket.io-client |
| 3 | App Movil Flutter | COMPLETADA | Emulador | Flutter + Provider + web_socket_channel |
| 4 | App Desktop Electron | COMPLETADA | 5174 | Electron + Vite + React |
| 5 | Tests Automatizados | COMPLETADA | - | WebDriverIO + Appium |

---

## Instalacion

### Requisitos Previos

- Node.js 18+
- pnpm (`npm install -g pnpm`)
- PostgreSQL 14+
- Google Chrome (para tests web/desktop)
- Python 3.10+ (para tests mobile)
- Flutter 3.10+ + Android Studio (para tests mobile)

### Paso 1: Clonar e instalar dependencias

```bash
# Clonar el proyecto
cd C:\Users\ppist\Desktop
# El proyecto ya esta en WebInventarioQA-Prueba

# Instalar dependencias del backend
cd WebInventarioQA-Prueba/backend
pnpm install

# Instalar dependencias del frontend web
cd ../frontend
pnpm install

# Instalar dependencias del desktop
cd ../inventario_qa_desktop
pnpm install

# Instalar dependencias de tests (web + desktop)
cd ../tests/web
pnpm install
cd ../desktop
pnpm install

# Instalar dependencias de tests mobile
cd ../mobile
pip install -r requirements.txt

# Instalar herramientas globales para tests
pnpm approve-builds   # Aprobar builds de esbuild, electron
cd ../..
```

### Paso 2: Base de datos PostgreSQL

```bash
# Crear la base de datos
cd backend

# Crear base de datos (si no existe)
psql -U postgres -c "CREATE DATABASE inventario_db;"

# Aplicar esquema de Prisma
node node_modules\prisma\build\index.js db push

# Generar cliente Prisma
node node_modules\prisma\build\index.js generate

# Sembrar datos de prueba (usuarios + categorias + productos)
node node_modules\prisma\build\index.js db seed
```

**Archivo `backend/.env`** (debe existir con estos valores):

```
DATABASE_URL="postgresql://postgres:1234as@localhost:5432/inventario_db"
PORT=3000
JWT_SECRET="clave_secreta_dev_inventario_qa_2026"
CORS_ORIGINS="http://localhost:5173,http://localhost:3001,http://localhost:5174"
NODE_ENV="development"
```

### Paso 3: Usuarios de prueba en la base de datos

El seed crea automaticamente estos usuarios al ejecutar `prisma db seed`:

| Rol | Email | Password | Redireccion |
|-----|-------|----------|-------------|
| ADMIN | admin@inventario.com | 123456 | /dashboard |
| CLIENTE | cliente@test.com | 123456 | /catalogo |

**Categorias creadas:** Electronica, Ropa, Alimentos, Herramientas, Deportes

**Productos creados:** 15 productos de prueba (Laptop HP, Mouse Logitech, Teclado Mecanico, Monitor Samsung, etc.)

---

## Ejecucion de Tests

### Comandos Automaticos (recomendado)

Desde la raiz del proyecto, un solo comando levanta servers + ejecuta tests + apaga todo:

```bash
# Tests Web: arranca backend:3000 + frontend:5173, ejecuta 25 tests, apaga todo
pnpm test:web:full

# Tests Desktop: arranca backend:3000 + desktop:5174, ejecuta 21 tests, apaga todo
pnpm test:desktop:full

# Todos los tests: arranca todo, ejecuta 46 tests, apaga todo
pnpm test:all:full
```

### Comandos Manuales

Si prefieres levantar los servidores por separado:

```bash
# Terminal 1: Backend
cd backend && pnpm dev

# Terminal 2: Frontend web O desktop
cd frontend && pnpm dev           # para tests web
cd inventario_qa_desktop && pnpm dev  # para tests desktop

# Terminal 3: Ejecutar tests
pnpm test:web                     # todos los web (25 tests)
pnpm test:desktop                 # todos los desktop (21 tests)
pnpm test:all                     # web + desktop (46 tests)
```

### Tests por modulo

```bash
# Web
pnpm test:web:login               # 5 tests de login
pnpm test:web:register            # 4 tests de registro
pnpm test:web:dashboard           # 6 tests de dashboard admin
pnpm test:web:catalogo            # 5 tests de catalogo cliente
pnpm test:web:navigation          # 5 tests de rutas y navegacion

# Desktop
pnpm test:desktop:login           # 5 tests de login
pnpm test:desktop:register        # 2 tests de registro
pnpm test:desktop:dashboard       # 6 tests de dashboard admin
pnpm test:desktop:catalogo        # 4 tests de catalogo cliente
pnpm test:desktop:navigation      # 4 tests de rutas y navegacion
```

### Tests Mobile (Flutter + Appium)

```bash
# Requiere: emulador Android/iOS corriendo + Appium server
cd tests/mobile

# Iniciar Appium server (en otra terminal)
appium

# Ejecutar tests
python -m pytest tests/ -v

# Por modulo
python -m pytest tests/test_login.py -v
python -m pytest tests/test_productos.py -v
python -m pytest tests/test_sync.py -v
```

---

## Estructura de Tests

```
tests/
├── web/                        # WebDriverIO + Chrome (React Web)
│   ├── wdio.conf.ts           # Config: Chrome, localhost:5173
│   ├── package.json
│   └── tests/
│       ├── login.test.ts       # 5 tests: form, credenciales, admin, cliente, registro
│       ├── register.test.ts    # 4 tests: form, registro, contrasenas, link login
│       ├── dashboard.test.ts   # 6 tests: dashboard, productos, crear, categorias, sync, navbar
│       ├── catalogo.test.ts    # 5 tests: catalogo, tarjetas, buscar, detalle, sync
│       └── navigation.test.ts  # 5 tests: redirect, 404, protegidas, titulo
│
├── desktop/                    # WebDriverIO + Chrome (Electron Desktop)
│   ├── wdio.conf.ts           # Config: Chrome, localhost:5174, HashRouter
│   ├── package.json
│   └── tests/
│       ├── login.test.ts       # 5 tests: form, precarga admin, admin, cliente, registro
│       ├── register.test.ts    # 2 tests: form, registro
│       ├── dashboard.test.ts   # 6 tests: dashboard, forms, productos, sync, eliminar
│       ├── catalogo.test.ts    # 4 tests: catalogo, tarjetas, info, solo lectura
│       └── navigation.test.ts  # 4 tests: redirect, 404, protegidas
│
├── mobile/                     # Appium + Python + Flutter Driver
│   ├── conftest.py            # Fixtures Appium + UiAutomator2 + Flutter
│   ├── requirements.txt       # appium-python-client, pytest, selenium
│   └── tests/
│       ├── test_login.py       # 5 tests: form, admin, cliente, credenciales, registro
│       ├── test_register.py    # 2 tests: form, registro
│       ├── test_productos.py   # 4 tests: lista, crear, buscar, detalle
│       ├── test_categorias.py  # 3 tests: abrir, crear, eliminar
│       └── test_sync.py        # 2 tests: indicador, actualizacion tiempo real
│
└── README.md
```

**Total: 46 tests web/desktop + 16 tests mobile = 62 tests automatizados**

---

## Resumen de Tecnologias

| Capa | Tecnologia | Version | Proposito |
|------|-----------|---------|----------|
| Backend | Node.js + Express | 5.2.1 | Server HTTP + API |
| Backend | PostgreSQL + Prisma | 5.22.0 | Base de datos |
| Backend | Socket.IO | 4.7.2 | WebSocket real-time |
| Frontend Web | React + Vite | 19.2.6 / 8.0.12 | UI Web |
| Desktop | Electron + Vite + React | 33+ / 8.0.12 / 19.2.6 | App de escritorio |
| Mobile | Flutter + Provider | 3.10+ | App iOS/Android |
| Tests Web/Desktop | WebDriverIO + Mocha | 9.x | Automatizacion browser |
| Tests Mobile | Appium + Python + pytest | 2.x / 3.x / 8.x | Automatizacion movil |

---

## Troubleshooting

### Tests Web/Desktop

- **Backend no responde**: Verificar que corre en :3000 (`pnpm dev` en backend/)
- **Frontend no responde**: Verificar que corre en :5173 o :5174
- **ChromeDriver**: WebDriverIO descarga automaticamente el ChromeDriver correcto
- **Tests fallan con "element not found"**: Verificar que el backend esta corriendo y la DB tiene datos (`pnpm prisma db seed`)
- **Error "Cannot read localStorage"**: Los tests limpian la sesion automaticamente, no requiere accion

### Tests Mobile

- **Flutter driver no encontrado**: `appium driver install --source=npm appium-flutter-driver`
- **APK no encontrado**: `cd inventario_qa_app && flutter build apk --debug`
- **Emulador no detectado**: `adb devices`
- **Elementos no encontrados**: Verificar los Key en los widgets Flutter

### Base de datos

- **Error de conexion**: Verificar PostgreSQL corriendo en puerto 5432
- **Tabla no existe**: Ejecutar `node node_modules\prisma\build\index.js db push`
- **Datos vacios**: Ejecutar `node node_modules\prisma\build\index.js db seed`
- **Error de Prisma**: Ejecutar `node node_modules\prisma\build\index.js generate` despues de cambiar .env

---

**Estado Global**: FASES 1, 2, 3, 4, 5 COMPLETADAS
