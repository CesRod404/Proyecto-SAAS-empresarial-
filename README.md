# NexoBusiness — Plataforma SaaS Empresarial Multi-Tenant

NexoBusiness es una aplicación web empresarial multi-tenant diseñada para que múltiples organizaciones gestionen empleados, clientes, catálogo de productos, inventario transaccional, ventas, reportes analíticos y usuarios internos bajo estricto aislamiento de datos, junto con un panel global de Superadministrador.

## Stack Tecnológico

- **Frontend (`apps/web`)**: React 18, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, React Hook Form, Zod, Axios, Recharts, Lucide React.
- **Backend (`apps/api`)**: Node.js, TypeScript, Express.js, Prisma ORM, PostgreSQL 16, Zod, JWT + Refresh Cookies HttpOnly, Argon2, Helmet, Rate Limiting, Pino, Swagger/OpenAPI.
- **Paquete compartido (`packages/shared`)**: Constantes RBAC, permisos, estados de dominio y esquemas Zod de paginación/respuestas.
- **Infraestructura**: Docker, Docker Compose, GitHub Actions CI.

## Requisitos Previos (Windows / macOS / Linux)

- Node.js `>= 20` (probado con `v22.15.0`)
- npm `>= 10`
- Docker Desktop (para PostgreSQL 16 local)

## Configuración Inicial

1. Copia el archivo de variables de entorno:
   ```powershell
   Copy-Item .env.example .env
   ```
2. Instala las dependencias del monorepo:
   ```powershell
   npm install
   ```
3. Compila el paquete compartido y verifica el proyecto:
   ```powershell
   npm run build
   npm run typecheck
   npm run lint
   npm run test
   ```

## Comandos Disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia simultáneamente API (`:4000`) y Frontend (`:5173`) |
| `npm run dev:api` | Inicia únicamente el backend Express en modo watch |
| `npm run dev:web` | Inicia únicamente el frontend Vite |
| `npm run build` | Compila `shared`, `api` y `web` |
| `npm run typecheck` | Verificación estricta de tipos TypeScript en todo el monorepo |
| `npm run lint` | Ejecuta ESLint sobre todo el repositorio |
| `npm run test` | Ejecuta pruebas automatizadas (Vitest + Supertest) |
| `npm run docker:up` | Levanta PostgreSQL 16 con Docker Compose |
| `npm run docker:down` | Detiene los contenedores de Docker Compose |

## Estado de Implementación por Fases

- [x] **Fase 1**: Inspección del repositorio, arquitectura monorepo, configuración base, sistema de diseño inicial, Swagger, middlewares base y CI.
- [ ] **Fase 2**: Diseño de base de datos, Prisma, PostgreSQL, migraciones y seed.
- [ ] **Fase 3**: Autenticación (Argon2, JWT, refresh cookies, CSRF), usuarios, empresas, membresías y RBAC.
- [ ] **Fase 4**: Middleware multi-tenant y pruebas automatizadas de aislamiento.
- [ ] **Fase 5**: Módulos backend de empleados, clientes, productos e inventario transaccional.
- [ ] **Fase 6**: Ventas transaccionales, reportes con exportación CSV y dashboard real.
- [ ] **Fase 7**: Interfaz empresarial completa integrada con el backend.
- [ ] **Fase 8**: Panel y API de Superadministrador.
- [ ] **Fase 9**: Pruebas integrales de seguridad, auditoría y corrección de errores.
- [ ] **Fase 10**: Dockerfiles de producción, documentación final (ERD, endpoints, guía completa).

## Documentación Adicional

- [Arquitectura del Sistema](docs/architecture.md)
- Documentación interactiva Swagger/OpenAPI (al iniciar la API): `http://localhost:4000/api/docs`
