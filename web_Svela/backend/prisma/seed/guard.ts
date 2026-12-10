const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', 'postgres']);

export function assertLocalSeedSafe(): void {
  if (process.env.NODE_ENV === 'production') {
    console.error('[seed] BLOQUEADO: el seed no puede ejecutarse con NODE_ENV=production.');
    process.exit(1);
  }

  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) {
    console.error('[seed] BLOQUEADO: DATABASE_URL no está definida.');
    process.exit(1);
  }

  let hostname = '';
  try {
    hostname = new URL(dbUrl).hostname;
  } catch {
    console.error('[seed] BLOQUEADO: DATABASE_URL inválida.');
    process.exit(1);
  }

  if (!LOCAL_HOSTS.has(hostname)) {
    console.error(
      `[seed] BLOQUEADO: DATABASE_URL apunta a "${hostname}", no a una base local (localhost/127.0.0.1/postgres).`,
    );
    process.exit(1);
  }
}
