import { DOCKER_COMPOSE_FILE } from '../config';
import { log, runCommand } from '../lib';

export async function run(): Promise<void> {
  runCommand(`docker compose -f ${DOCKER_COMPOSE_FILE} up -d`);
  log.success('Contenedores Docker iniciados');
}
