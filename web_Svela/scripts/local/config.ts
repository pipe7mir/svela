export const LOCAL_PORTS = {
  web: 3000,
  api: 4000,
  postgres: 5432,
  adminer: 8080,
  minioApi: 9000,
  minioConsole: 9001,
  mailpitSmtp: 1025,
  mailpitUi: 8025,
} as const;

export const LOCAL_URLS = {
  web: `http://localhost:${String(LOCAL_PORTS.web)}`,
  admin: `http://localhost:${String(LOCAL_PORTS.web)}/admin`,
  api: `http://localhost:${String(LOCAL_PORTS.api)}`,
  swagger: `http://localhost:${String(LOCAL_PORTS.api)}/docs`,
  mailpit: `http://localhost:${String(LOCAL_PORTS.mailpitUi)}`,
  minio: `http://localhost:${String(LOCAL_PORTS.minioConsole)}`,
  adminer: `http://localhost:${String(LOCAL_PORTS.adminer)}`,
} as const;

export const DOCKER_COMPOSE_FILE = 'docker/docker-compose.local.yml';
export const TEST_USERS_FILE = '.local/test-users.md';

export const TIMEOUTS = {
  dockerHealthyMs: 60_000,
  appsReadyMs: 90_000,
  pollBaseMs: 500,
  pollMaxMs: 4_000,
} as const;

export const REQUIRED_NODE_MAJOR = 22;
