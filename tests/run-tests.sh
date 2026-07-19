#!/bin/bash

# Script de inicio rapido para tests de Inventario QA
# Uso: ./run-tests.sh [web|desktop|mobile|all]

set -e

PROJECT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TESTS_ROOT="$(cd "$(dirname "$0")" && pwd)"

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

print_header() {
    echo -e "${GREEN}========================================${NC}"
    echo -e "${GREEN}  Inventario QA - Test Runner${NC}"
    echo -e "${GREEN}========================================${NC}"
}

check_backend() {
    echo -e "${YELLOW}Verificando backend...${NC}"
    if curl -s http://localhost:3000/api/health > /dev/null 2>&1; then
        echo -e "${GREEN}Backend esta corriendo en :3000${NC}"
        return 0
    else
        echo -e "${RED}Backend NO esta corriendo en :3000${NC}"
        echo -e "${YELLOW}Inicia el backend con: cd $PROJECT_ROOT/backend && pnpm dev${NC}"
        return 1
    fi
}

check_web_frontend() {
    echo -e "${YELLOW}Verificando frontend web...${NC}"
    if curl -s http://localhost:5173 > /dev/null 2>&1; then
        echo -e "${GREEN}Frontend web esta corriendo en :5173${NC}"
        return 0
    else
        echo -e "${RED}Frontend web NO esta corriendo en :5173${NC}"
        echo -e "${YELLOW}Inicia el frontend con: cd $PROJECT_ROOT/frontend && pnpm dev${NC}"
        return 1
    fi
}

check_desktop() {
    echo -e "${YELLOW}Verificando frontend desktop...${NC}"
    if curl -s http://localhost:5174 > /dev/null 2>&1; then
        echo -e "${GREEN}Frontend desktop esta corriendo en :5174${NC}"
        return 0
    else
        echo -e "${RED}Frontend desktop NO esta corriendo en :5174${NC}"
        echo -e "${YELLOW}Inicia el desktop con: cd $PROJECT_ROOT/inventario_qa_desktop && pnpm dev${NC}"
        return 1
    fi
}

install_web_deps() {
    echo -e "${YELLOW}Instalando dependencias de tests web...${NC}"
    cd "$TESTS_ROOT/web"
    npm install
    echo -e "${GREEN}Dependencias web instaladas${NC}"
}

install_desktop_deps() {
    echo -e "${YELLOW}Instalando dependencias de tests desktop...${NC}"
    cd "$TESTS_ROOT/desktop"
    npm install
    echo -e "${GREEN}Dependencias desktop instaladas${NC}"
}

install_mobile_deps() {
    echo -e "${YELLOW}Instalando dependencias de tests movil...${NC}"
    cd "$TESTS_ROOT/mobile"
    pip install -r requirements.txt
    echo -e "${GREEN}Dependencias movil instaladas${NC}"
}

run_web_tests() {
    echo -e "${GREEN}Ejecutando tests web...${NC}"
    cd "$TESTS_ROOT/web"
    npm test
}

run_desktop_tests() {
    echo -e "${GREEN}Ejecutando tests desktop...${NC}"
    cd "$TESTS_ROOT/desktop"
    npm test
}

run_mobile_tests() {
    echo -e "${GREEN}Ejecutando tests movil...${NC}"
    cd "$TESTS_ROOT/mobile"
    pytest tests/ -v --html=report.html
}

print_header

case "${1:-help}" in
    web)
        echo -e "${YELLOW}Tests Web (React)${NC}"
        check_backend || exit 1
        check_web_frontend || exit 1
        install_web_deps
        run_web_tests
        ;;
    desktop)
        echo -e "${YELLOW}Tests Desktop (Electron)${NC}"
        check_backend || exit 1
        check_desktop || exit 1
        install_desktop_deps
        run_desktop_tests
        ;;
    mobile)
        echo -e "${YELLOW}Tests Movil (Flutter)${NC}"
        check_backend || exit 1
        install_mobile_deps
        run_mobile_tests
        ;;
    all)
        echo -e "${YELLOW}Todos los tests${NC}"
        check_backend || exit 1

        echo ""
        echo -e "${GREEN}=== TESTS WEB ===${NC}"
        check_web_frontend && install_web_deps && run_web_tests

        echo ""
        echo -e "${GREEN}=== TESTS DESKTOP ===${NC}"
        check_desktop && install_desktop_deps && run_desktop_tests

        echo ""
        echo -e "${GREEN}=== TESTS MOVIL ===${NC}"
        install_mobile_deps && run_mobile_tests
        ;;
    *)
        echo "Uso: $0 [web|desktop|mobile|all]"
        echo ""
        echo "  web     - Ejecuta tests del frontend React"
        echo "  desktop - Ejecuta tests del Electron desktop"
        echo "  mobile  - Ejecuta tests de Flutter (requiere emulador)"
        echo "  all     - Ejecuta todos los tests"
        echo ""
        echo "Prerequisitos:"
        echo "  - Backend corriendo en :3000"
        echo "  - Frontend web en :5173 (para tests web)"
        echo "  - Frontend desktop en :5174 (para tests desktop)"
        echo "  - Android Emulator (para tests movil)"
        echo ""
        echo "Instalacion de dependencias:"
        echo "  cd tests/web && npm install"
        echo "  cd tests/desktop && npm install"
        echo "  cd tests/mobile && pip install -r requirements.txt"
        exit 1
        ;;
esac

echo ""
echo -e "${GREEN}Tests completados!${NC}"
