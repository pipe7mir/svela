import { LOCAL_PORTS, LOCAL_URLS } from './config';
import { isPortListening } from './lib';

async function checkHttp(url: string): Promise<string> {
  try {
    const res = await fetch(url);
    return res.ok ? 'UP' : `HTTP ${String(res.status)}`;
  } catch {
    return 'DOWN';
  }
}

async function main(): Promise<void> {
  const [pgUp, adminerUp, web, api, mailpit, minio] = await Promise.all([
    isPortListening(LOCAL_PORTS.postgres),
    isPortListening(LOCAL_PORTS.adminer),
    checkHttp(LOCAL_URLS.web),
    checkHttp(`${LOCAL_URLS.api}/health`),
    checkHttp(`${LOCAL_URLS.mailpit}/api/v1/info`),
    checkHttp(`http://localhost:${String(LOCAL_PORTS.minioApi)}/minio/health/live`),
  ]);

  console.table([
    { Servicio: 'Web (Next.js)', Estado: web, URL: LOCAL_URLS.web },
    { Servicio: 'API (NestJS)', Estado: api, URL: LOCAL_URLS.api },
    { Servicio: 'PostgreSQL 16', Estado: pgUp ? 'UP' : 'DOWN', URL: 'localhost:5432' },
    { Servicio: 'MinIO', Estado: minio, URL: LOCAL_URLS.minio },
    { Servicio: 'Mailpit', Estado: mailpit, URL: LOCAL_URLS.mailpit },
    { Servicio: 'Adminer', Estado: adminerUp ? 'UP' : 'DOWN', URL: LOCAL_URLS.adminer },
  ]);
}

void main();
