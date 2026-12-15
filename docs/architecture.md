# Arquitectura del Sistema — NexoBusiness

NexoBusiness es una plataforma SaaS empresarial **Multi-Tenant** diseñada con una arquitectura modular en monorepo, aislamiento estricto de datos por empresa (`companyId`) en una única base de datos PostgreSQL y control de acceso basado en roles y permisos (RBAC).

## Diagrama de Arquitectura

```mermaid
flowchart LR
  subgraph Client["Navegador (apps/web)"]
    UI["React + TypeScript + Tailwind CSS"]
    RQ["TanStack Query + Axios"]
    UI --> RQ
  end

  subgraph Edge["Seguridad & API Gateway (apps/api)"]
    Helmet["Helmet + CORS + Rate Limit"]
    Auth["Auth JWT + Refresh Cookie HttpOnly + CSRF"]
    Tenant["Tenant Context Middleware (companyId)"]
    RBAC["RBAC / Permission Guard"]
    Helmet --> Auth --> Tenant --> RBAC
  end

  subgraph Modules["Módulos de Dominio"]
    M1["Auth / Users / Invitations"]
    M2["Employees / Customers"]
    M3["Products / Inventory (TX)"]
    M4["Sales / Reports / Dashboard"]
    M5["SuperAdmin / Subscriptions / Audit"]
  end

  subgraph Data["Persistencia"]
    Prisma["Prisma ORM"]
    PG[("PostgreSQL 16 (Shared Schema + companyId)")]
    Prisma --> PG
  end

  RQ -->|HTTPS / REST JSON| Helmet
  RBAC --> Modules
  Modules --> Prisma
```

## Estructura del Monorepo

```text
nexobusiness/
├── apps/
│   ├── api/                 # Backend REST API (Node.js, Express, TypeScript, Prisma)
│   │   ├── prisma/          # Esquema relacional, migraciones y seed (Fase 2)
│   │   └── src/
│   │       ├── config/      # Variables de entorno (Zod), logger (Pino), Swagger
│   │       ├── middlewares/ # Error handler, validación, rate limiting, auth, tenant, RBAC
│   │       ├── modules/     # Módulos por dominio (auth, employees, customers, sales, etc.)
│   │       ├── routes/      # Registro central de endpoints REST
│   │       ├── utils/       # Clases de error, helpers de respuesta
│   │       └── validators/  # Validadores reutilizables
│   └── web/                 # Frontend SPA (React, Vite, Tailwind, TanStack Query)
│       └── src/
│           ├── app/         # Providers globales, router y shell principal
│           ├── components/  # Sistema de diseño reutilizable (ui/)
│           ├── features/    # Módulos funcionales (auth, dashboard, employees, etc.)
│           ├── hooks/       # Hooks personalizados
│           ├── layouts/     # Layouts (Empresarial, Auth, SuperAdmin)
│           ├── services/    # Cliente Axios y servicios API
│           ├── types/       # Tipos del cliente
│           └── utils/       # Formateadores y helpers
├── packages/
│   └── shared/              # Contratos compartidos: roles, permisos, estados, paginación Zod
├── docker/                  # Dockerfiles y scripts de contenedor (Fase 10)
├── docs/                    # Documentación de arquitectura, ERD y guías
├── .github/workflows/       # Integración continua (GitHub Actions)
├── docker-compose.yml       # Orquestación local (PostgreSQL 16 + servicios)
└── README.md
```

## Principios de Aislamiento Multi-Tenant

1. **Identificación por sesión**: El `companyId` nunca se acepta como fuente de verdad desde el body/query del frontend; se resuelve desde el JWT + membresía activa en base de datos.
2. **Validación de estado de la empresa**: Un tenant con estado `SUSPENDED` es bloqueado automáticamente en el middleware de contexto empresarial.
3. **Consultas acotadas**: Todas las operaciones CRUD empresariales requieren el `companyId` del contexto autenticado en sus cláusulas `where`.
4. **Separación SuperAdmin vs Empresa**: El panel global opera bajo rutas `/api/admin/*` protegidas exclusivamente por el rol `SUPER_ADMIN`.
5. **Integridad transaccional**: Movimientos de inventario, creación de ventas y cancelaciones/reversiones se ejecutan dentro de transacciones ACID de PostgreSQL.
