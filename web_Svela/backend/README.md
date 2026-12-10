# @sandravela/api

API REST de **sandravela.co** construida con NestJS 11, Prisma 6, PostgreSQL 16 y validación Zod compartida desde `@sandravela/contracts`.

## Características principales

- **Arquitectura modular por dominio** (`src/modules/*`) con controladores delgados, repositorios sobre `BaseRepository` y reglas de negocio puras en `rules/`.
- **Autenticación y roles**: JWT access (15 min) + refresh token (7 días en cookie `httpOnly` con rotación) y contraseñas con `argon2`. Roles `ADMIN` y `EDITOR`.
- **Promociones inteligentes**: cálculo puro de estado (`computeStatus`), visibilidad por ubicación (`topbar`, `hero`, `plans`, `popup`), cron cada 5 minutos para expiración automática y duplicación como borrador.
- **Revalidación automática del frontend**: eventos internos (`@nestjs/event-emitter`) + `RevalidationInterceptor` que envían `POST WEB_URL/api/revalidate` con reintentos exponenciales.
- **Media**: subida multipart (máx. 5 MB), conversión a WebP en 480, 960 y 1600 px con `sharp` y almacenamiento en S3 / Cloudflare R2.
- **Seguridad y cumplimiento (Ley 1581 de 2012)**: Helmet, CORS restringido a `WEB_URL`, throttling global y específico en `/public/leads`, logs con Pino con redacción de datos sensibles y formato de error uniforme.
- **Swagger**: disponible en `/docs`.

## Comandos

```bash
# Generar cliente Prisma
pnpm --filter @sandravela/api prisma:generate

# Aplicar migraciones (requiere PostgreSQL activo: pnpm db:up)
pnpm --filter @sandravela/api prisma:migrate

# Ejecutar seed inicial (requiere SEED_ADMIN_PASSWORD en entorno)
SEED_ADMIN_PASSWORD="tu-password-seguro" pnpm --filter @sandravela/api prisma:seed

# Calidad y pruebas
pnpm --filter @sandravela/api lint
pnpm --filter @sandravela/api typecheck
pnpm --filter @sandravela/api test
pnpm --filter @sandravela/api test:e2e
pnpm --filter @sandravela/api build
```
