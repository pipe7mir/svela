# sandravela.co — Plataforma Clínica y Panel de Administración

Monorepo de **sandravela.co** (sitio web profesional de psicología clínica presencial y online en Colombia), construido con arquitectura desacoplada entre **Next.js 15** y **NestJS 11**, contratos **Zod / TypeScript** compartidos y estándares estrictos de calidad, rendimiento y ciberseguridad (**OWASP Top 10**).

---

## Arquitectura del Monorepo

```text
web_Svela/
├─ backend/            # API REST NestJS 11 + Prisma 6 + Swagger (/docs)
├─ frontend/           # Next.js 15 App Router (Sitio público + Panel /admin)
├─ packages/
│  ├─ config/          # Configuraciones compartidas de ESLint, Prettier y TypeScript
│  └─ contracts/       # Esquemas Zod y tipos TypeScript compartidos
├─ docker/             # PostgreSQL 16, MinIO (S3 local), Mailpit y Adminer
├─ scripts/local/      # Scripts de orquestación local (pnpm local:up, reset, etc.)
└─ .github/workflows/  # CI (typecheck, lint, test, build)
```

---

## Funcionalidades Principales

### Sitio Público (`frontend`)
- **Landing editorial administrable**: Hero, sección *Sobre mí*, servicios, planes, promociones activas, blog tipo revista, preguntas frecuentes y testimonios conectados en vivo con el panel `/admin`.
- **Cortinas cinematográficas y fluidez GPU**: Cortina de bienvenida configurable (`CurtainIntro`), transiciones de sesión (`TransitionCurtain`), fondos con gradientes acelerados por GPU y animaciones respetuosas con `prefers-reduced-motion`.
- **Agenda y confirmación de reserva (`/agenda`)**: Selección de horario, registro de solicitud de cita (`Lead`) con consentimiento Ley 1581 y tarjeta de confirmación animada.
- **Rendimiento y estabilidad**: Caché ISR (`revalidate = 60` + revalidación bajo demanda por tags), `React.cache` en servidor, deduplicación de peticiones `GET`, caché en cliente y limitador de tasa para evitar ráfagas de consultas.

### Panel de Administración (`/admin`)
- **Dashboard dinámico**: Contadores y métricas reales de visitas (por dispositivo y país, sin datos quemados) y resumen de actividad.
- **Gestión integral de contenidos**: Promociones, Servicios, Planes, Testimonios, Preguntas Frecuentes, Medios (S3/MinIO), Contactos/Leads, Usuarios y Ajustes generales + editor de portada (`HomeContent`).
- **Editor de Blog tipo revista**: Editor completo con soporte para imágenes y vista previa editorial.

### Backend (`backend` — NestJS 11 + Prisma)
- **WhatsApp Cloud API + Respuestas Rápidas + Bot IA**:
  - CRUD de respuestas rápidas (`/admin/whatsapp/quick-replies`) con atajos (`/bienvenida`, `/precios`, etc.) y variables (`{{nombre}}`).
  - Webhook oficial de Meta (`/public/whatsapp/webhook`) con verificación `timingSafeEqual` y firma `X-Hub-Signature-256` sobre `rawBody`.
  - Bot de IA asistido por código (`WhatsAppAiService`) conectado al catálogo real y listo para enlazar con cualquier API LLM compatible con OpenAI, más traspaso a atención humana (`handoff`).
- **Pagos Wompi y PayPal (Anticipo obligatorio del 50%)**:
  - Cálculo autoritativo del `50%` en servidor desde PostgreSQL (el cliente nunca define precios).
  - **Wompi**: Firma de integridad `SHA-256`, checkout parametrizado y verificación criptográfica de webhooks (`x-event-checksum`).
  - **PayPal**: Creación y captura server-side (`/v2/checkout/orders`) y verificación de webhooks vía `/v1/notifications/verify-webhook-signature`.
  - Confirmación automática de la cita (`Lead.bookingStatus = 'confirmed'`) en transacción atómica al aprobarse el anticipo.
- **Ciberseguridad OWASP Top 10**:
  - Contraseñas con `argon2id`, bloqueo temporal tras `5` intentos fallidos (`15 min`), verificación dummy contra enumeración por tiempo, detección de reutilización de `refresh_token` con revocación total de sesiones, cookies `HttpOnly; SameSite=Strict`, `@Throttle` en endpoints sensibles, cabeceras `Helmet` + `next.config.ts` y redacción de PII/secretos en logs.

---

## Requisitos Previos

- **Node.js**: `22 LTS` (ver `.nvmrc`)
- **pnpm**: `9.x`
- **Docker Desktop** corriendo (macOS, Linux o WSL2)

---

## Despliegue Local Rápido (Un solo comando)

```bash
pnpm install
pnpm local:up
```

`pnpm local:up` verifica puertos y requisitos, genera `.env.local` en `backend/` y `frontend/` si no existen, levanta **PostgreSQL 16**, **MinIO**, **Mailpit** y **Adminer** en Docker, aplica el esquema de Prisma, siembra datos iniciales y arranca `backend` y `frontend` en paralelo.

> Las credenciales locales de prueba se guardan únicamente en `.local/test-users.md` (ignorado por Git). Puedes consultarlas con `pnpm local:users`.

### Servicios y Puertos Locales

| Servicio         | URL / Puerto                  | Descripción                                         |
| ---------------- | ----------------------------- | --------------------------------------------------- |
| Sitio público    | `http://localhost:3000`       | Next.js App Router                                  |
| Panel admin      | `http://localhost:3000/admin` | Gestión de contenidos, blog, métricas y ajustes     |
| API NestJS       | `http://localhost:4000`       | Backend REST                                        |
| Swagger OpenAPI  | `http://localhost:4000/docs`  | Documentación interactiva de endpoints              |
| Mailpit          | `http://localhost:8025`       | Bandeja SMTP local (puerto `1025`)                  |
| MinIO Console    | `http://localhost:9001`       | Almacenamiento S3 local (`9000`, `sandravela-media`)|
| Adminer          | `http://localhost:8080`       | Gestor web de PostgreSQL (`5432`)                   |

### Comandos Locales Disponibles

- `pnpm local:up`: levanta infraestructura Docker, migra, siembra e inicia backend + frontend.
- `pnpm local:down`: detiene los contenedores sin borrar los datos.
- `pnpm local:reset`: borra volúmenes, vuelve a migrar y siembra desde cero (pide escribir `RESET`).
- `pnpm local:seed`: ejecuta la siembra de datos de prueba.
- `pnpm local:users`: muestra los usuarios de prueba disponibles.
- `pnpm local:status`: comprueba el estado de contenedores y endpoints.

---

## Variables de Entorno

Copia `.env.example` como punto de referencia (en desarrollo local `pnpm local:up` crea `.env.local` automáticamente):

```bash
cp .env.example .env
```

| Grupo | Variables principales |
| ----- | --------------------- |
| Base de datos | `DATABASE_URL`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` |
| Autenticación | `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `REVALIDATE_SECRET` |
| URLs | `API_URL`, `WEB_URL`, `NEXT_PUBLIC_API_URL` |
| Almacenamiento S3/R2 | `STORAGE_ENDPOINT`, `STORAGE_REGION`, `STORAGE_BUCKET`, `STORAGE_ACCESS_KEY_ID`, `STORAGE_SECRET_ACCESS_KEY`, `STORAGE_PUBLIC_URL` |
| Correo SMTP | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` |
| WhatsApp & Bot IA *(opcional)* | `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_VERIFY_TOKEN`, `WHATSAPP_APP_SECRET`, `WHATSAPP_AI_ENABLED`, `AI_BOT_API_URL`, `AI_BOT_API_KEY`, `AI_BOT_MODEL` |
| Wompi & PayPal *(opcional)* | `WOMPI_PUBLIC_KEY`, `WOMPI_PRIVATE_KEY`, `WOMPI_INTEGRITY_SECRET`, `WOMPI_EVENTS_SECRET`, `WOMPI_ENV`, `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, `PAYPAL_WEBHOOK_ID`, `PAYPAL_ENV`, `PAYPAL_CURRENCY`, `PAYPAL_COP_TO_USD_RATE` |

> Nunca subas archivos `.env` ni `.env.local` con credenciales reales al repositorio.

---

## Scripts del Monorepo

| Script             | Descripción                                                          |
| ------------------ | -------------------------------------------------------------------- |
| `pnpm dev`         | Inicia backend y frontend en modo watch vía Turborepo                |
| `pnpm build`       | Compila paquetes y aplicaciones respetando dependencias (`^build`)   |
| `pnpm lint`        | Ejecuta ESLint en todo el monorepo                                   |
| `pnpm lint:fix`    | Corrige automáticamente errores de ESLint                            |
| `pnpm typecheck`   | Verifica tipos TypeScript sin emitir archivos                        |
| `pnpm test`        | Ejecuta las pruebas del monorepo                                     |
| `pnpm format`      | Formatea el código con Prettier                                      |
| `pnpm format:check`| Verifica el formato con Prettier                                     |
| `pnpm db:up`       | Levanta únicamente Docker Compose (`docker/docker-compose.yml`)      |
| `pnpm db:down`     | Detiene los contenedores de Docker Compose                           |

---

## Reglas de Calidad y Modularidad

Validadas automáticamente con ESLint, Prettier, `husky` + `lint-staged` y GitHub Actions:

- **Máximo 150 líneas por archivo** (`max-lines`).
- **Máximo 40 líneas por función o componente** (`max-lines-per-function`).
- **Máximo 3 niveles de anidación** en bloques (`max-depth`) y JSX (`react/jsx-max-depth`).
- **Complejidad ciclomática máxima de 8** (`complexity`) y **máximo 3 parámetros** por función (`max-params`).
- **Máximo 100 caracteres por línea** (Prettier `printWidth: 100` y `.editorconfig`).
- **Un componente por archivo** en React (`react/no-multi-comp`).
- **Tipado estricto**: `strictTypeChecked`, prohibido `any`, `noUncheckedIndexedAccess` y `exactOptionalPropertyTypes`.
