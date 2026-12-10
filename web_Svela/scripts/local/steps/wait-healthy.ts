import { DOCKER_COMPOSE_FILE, LOCAL_PORTS, TIMEOUTS } from '../config';
import { delay, log, runCommandQuiet, waitForHttp } from '../lib';

async function waitForPostgres(): Promise<void> {
  const deadline = Date.now() + TIMEOUTS.dockerHealthyMs;
  let waitMs: number = TIMEOUTS.pollBaseMs;

  while (Date.now() < deadline) {
    const res = runCommandQuiet(
      `docker compose -f ${DOCKER_COMPOSE_FILE} exec -T postgres pg_isready -U sandravela`,
    );
    if (res.ok) {
      return;
    }
    await delay(waitMs);
    waitMs = Math.min(waitMs * 2, TIMEOUTS.pollMaxMs);
  }
  throw new Error('PostgreSQL no respondió a tiempo');
}

export async function run(): Promise<void> {
  await waitForPostgres();
  await waitForHttp({
    url: `http://localhost:${String(LOCAL_PORTS.minioApi)}/minio/health/live`,
    timeoutMs: TIMEOUTS.dockerHealthyMs,
    baseDelayMs: TIMEOUTS.pollBaseMs,
    maxDelayMs: TIMEOUTS.pollMaxMs,
  });
  await waitForHttp({
    url: `http://localhost:${String(LOCAL_PORTS.mailpitUi)}/api/v1/info`,
    timeoutMs: TIMEOUTS.dockerHealthyMs,
    baseDelayMs: TIMEOUTS.pollBaseMs,
    maxDelayMs: TIMEOUTS.pollMaxMs,
  });
  log.success('PostgreSQL, MinIO y Mailpit saludables');
}
