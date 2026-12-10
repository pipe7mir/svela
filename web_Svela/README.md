# sandravela.co — Base Técnica (Monorepo)

Base técnica del proyecto **sandravela.co** (sitio comercial de psicología clínica en Colombia). Monorepo con frontend y backend desacoplados, contratos de datos compartidos y reglas estrictas de calidad y modularidad.

## Arquitectura

```text
sandravela/
├─ backend/           # NestJS 11 + Prisma 6 + Swagger (/docs)
├─ frontend/          # Next.js 15 App Router + Panel Admin (/admin)
├─ packages/
│  ├─ config/         # ESLint (flat config), Prettier y TSConfig compartidos
│  └─ contracts/      # Esquemas Zod y tipos TypeScript compartidos
├─ docker/            # PostgreSQL 16, MinIO, Mailpit y Adminer
├─ scripts/local/     # Orquestación local (pnpm local:up)
└─ .github/workflows/ # CI en pull requests (typecheck, lint, test, build)
```

## Requisitos

- **Node.js**: `22 LTS` (ver `.nvmrc`)
- **pnpm**: `9.x`
- **Docker** y **Docker Compose**: para PostgreSQL 16 y Adminer en local

## Variables de entorno

Copia `.env.example` a `.env` en la raíz y ajusta los valores de desarrollo:

```bash
cp .env.example .env
```

> Nunca subas archivos `.env` ni credenciales reales al repositorio.

## Desarrollo local (un solo comando)

### Requisitos

- **Node.js 22 LTS** (ver `.nvmrc`)
- **pnpm 9.x**
- **Docker Desktop** corriendo (macOS Apple Silicon, Linux o WSL2)

### Comando único

```bash
pnpm local:up
```

Este comando verifica puertos y requisitos, crea `.env.local` en `backend/` y `frontend/` si no existen, levanta PostgreSQL 16, MinIO, Mailpit y Adminer en Docker, ejecuta migraciones, siembra usuarios/datos de prueba (si la base está vacía) y arranca `backend` y `frontend` en paralelo.

Las credenciales generadas se guardan **solo** en `.local/test-users.md` (ignorado por Git). Puedes consultarlas con `pnpm local:users`.

### Servicios locales

| Servicio       | URL / Puerto              | Descripción                           |
| -------------- | ------------------------- | ------------------------------------- |
| Sitio público  | `http://localhost:3000`   | Next.js App Router                    |
| Panel admin    | `http://localhost:3000/admin` | Gestión de promociones y contenidos |
| API NestJS     | `http://localhost:4000`   | Backend REST                          |
| Swagger        | `http://localhost:4000/docs` | Documentación OpenAPI              |
| Mailpit        | `http://localhost:8025`   | Bandeja SMTP local (puerto `1025`)    |
| MinIO Console  | `http://localhost:9001`   | S3 local (API en `9000`, bucket `sandravela-media`) |
| Adminer        | `http://localhost:8080`   | Gestor web de PostgreSQL (`5432`)     |

### Otros comandos locales

- `pnpm local:down`: detiene los contenedores sin borrar datos.
- `pnpm local:reset`: borra volúmenes y vuelve a migrar y sembrar (pide confirmar escribiendo `RESET`).
- `pnpm local:seed`: vuelve a ejecutar la siembra de datos de prueba.
- `pnpm local:users`: muestra la tabla de usuarios de prueba.
- `pnpm local:status`: verifica el estado de cada servicio y sus URLs.

### Problemas comunes

- **Puerto ocupado**: ejecuta `pnpm local:down` o identifica y cierra el proceso en conflicto (`lsof -i :3000` o `:4000` en macOS/Linux).
- **Docker apagado**: abre Docker Desktop y espera a que el daemon esté listo antes de correr `pnpm local:up`.
- **Migración fallida**: ejecuta `pnpm local:reset` para recrear el esquema limpio en desarrollo local.

## Base de datos (Docker)

Levantar PostgreSQL 16 y Adminer:

```bash
pnpm db:up
```

- PostgreSQL: `localhost:5432`
- Adminer: `http://localhost:8080`

Detener los contenedores:

```bash
pnpm db:down
```

## Scripts principales

| Script            | Descripción                                                        |
| ----------------- | ------------------------------------------------------------------ |
| `pnpm dev`        | Inicia `apps/api` (`:3001`) y `apps/web` (`:3000`) en modo watch   |
| `pnpm build`      | Compila paquetes y aplicaciones respetando dependencias (`^build`) |
| `pnpm lint`       | Ejecuta ESLint en todo el monorepo                                 |
| `pnpm lint:fix`   | Corrige automáticamente errores de ESLint cuando es posible        |
| `pnpm typecheck`  | Verifica tipos TypeScript sin emitir archivos                      |
| `pnpm test`       | Ejecuta las suites de pruebas del monorepo                         |
| `pnpm format`     | Formatea el código con Prettier                                    |
| `pnpm db:up`      | Levanta PostgreSQL 16 y Adminer con Docker Compose                 |
| `pnpm db:down`    | Detiene los servicios de Docker Compose                            |

## Reglas de modularidad y calidad

Aplican a **todo** el repositorio y se validan en ESLint, `pre-commit` (`husky` + `lint-staged`) y CI:

- **Máximo 150 líneas por archivo** (`max-lines`, sin contar líneas en blanco ni comentarios); si supera 120 líneas, dividir en módulos.
- **Máximo 40 líneas por función o componente** (`max-lines-per-function`).
- **Máximo 3 niveles de anidación** en bloques (`max-depth`) y JSX (`react/jsx-max-depth`).
- **Complejidad ciclomática máxima de 8** (`complexity`) y **máximo 3 parámetros** por función (`max-params`; usar objetos tipados para más).
- **Máximo 100 caracteres por línea** (Prettier `printWidth: 100` y `.editorconfig`).
- **Un componente por archivo** en React (`react/no-multi-comp`) y un barrel `index.ts` por carpeta pública.
- **Tipado estricto**: `typescript-eslint` en modo `strictTypeChecked`, prohibido `any`, retorno explícito en funciones exportadas, `noUncheckedIndexedAccess`, `noImplicitOverride` y `exactOptionalPropertyTypes`.
- **Sin valores mágicos**: extraer constantes con nombre.
- **Imports ordenados alfabéticamente por grupos** y sin ciclos (`import/order`, `import/no-cycle`).
- **Commits convencionales** validados con `commitlint` (`feat:`, `fix:`, `chore:`, etc.).

## Variante de repositorios separados (referencia)

Si se requiriera separar `apps/api` y `apps/web` en repositorios independientes, `packages/config` y `packages/contracts` deben publicarse como paquetes privados en **GitHub Packages** con versionado semántico:

1. Configurar `.npmrc` en cada repo apuntando el scope `@sandravela` a `https://npm.pkg.github.com`.
2. Instalar en cada repositorio:
   ```bash
   pnpm add -D @sandravela/config@^0.1.0
   pnpm add @sandravela/contracts@^0.1.0
   ```
