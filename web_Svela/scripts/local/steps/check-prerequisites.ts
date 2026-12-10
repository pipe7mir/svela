import { LOCAL_PORTS, REQUIRED_NODE_MAJOR } from '../config';
import { isPortFree, log, runCommandQuiet } from '../lib';

const PORTS_TO_CHECK: Array<{ name: string; port: number }> = [
  { name: 'web', port: LOCAL_PORTS.web },
  { name: 'api', port: LOCAL_PORTS.api },
  { name: 'postgres', port: LOCAL_PORTS.postgres },
  { name: 'minio-api', port: LOCAL_PORTS.minioApi },
  { name: 'minio-console', port: LOCAL_PORTS.minioConsole },
  { name: 'mailpit-ui', port: LOCAL_PORTS.mailpitUi },
  { name: 'mailpit-smtp', port: LOCAL_PORTS.mailpitSmtp },
];

function checkBinaries(): void {
  const major = Number(process.versions.node.split('.')[0]);
  if (major < REQUIRED_NODE_MAJOR) {
    throw new Error(`Node.js ${String(REQUIRED_NODE_MAJOR)}+ requerido (actual: ${process.version}). Usa nvm/fnm.`);
  }
  if (!runCommandQuiet('pnpm -v').ok) {
    throw new Error('pnpm no encontrado. Instálalo con: npm install -g pnpm@9');
  }
  if (!runCommandQuiet('docker info').ok) {
    throw new Error('Docker no está corriendo. Inicia Docker Desktop y reintenta.');
  }
}

export async function run(): Promise<void> {
  checkBinaries();
  const busy: string[] = [];
  for (const item of PORTS_TO_CHECK) {
    if (!(await isPortFree(item.port))) {
      busy.push(`${item.name} (${String(item.port)})`);
    }
  }
  if (busy.length > 0) {
    throw new Error(
      `Puertos ocupados: ${busy.join(', ')}. Ejecuta "pnpm local:down" o libera los procesos.`,
    );
  }
  log.success('Requisitos y puertos verificados');
}
