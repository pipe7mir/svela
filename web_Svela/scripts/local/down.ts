import { DOCKER_COMPOSE_FILE } from './config';
import { log, runCommand } from './lib';

function main(): void {
  log.info('Deteniendo servicios locales (sin borrar volúmenes)...');
  runCommand(`docker compose -f ${DOCKER_COMPOSE_FILE} down`);
  log.success('Servicios detenidos');
}

main();
