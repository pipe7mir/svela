import { createConnection, createServer } from 'node:net';

export function isPortListening(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = createConnection({ port, host: '127.0.0.1' });
    socket.once('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.once('error', () => {
      resolve(false);
    });
  });
}

export function isPortFree(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const server = createServer();
    server.once('error', () => {
      resolve(false);
    });
    server.once('listening', () => {
      server.close(() => {
        resolve(true);
      });
    });
    server.listen(port, '127.0.0.1');
  });
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function waitForHttp(params: {
  url: string;
  timeoutMs: number;
  baseDelayMs: number;
  maxDelayMs: number;
}): Promise<void> {
  const deadline = Date.now() + params.timeoutMs;
  let waitMs = params.baseDelayMs;

  while (Date.now() < deadline) {
    try {
      const res = await fetch(params.url);
      if (res.ok || res.status < 500) {
        return;
      }
    } catch {
      // retry
    }
    await delay(waitMs);
    waitMs = Math.min(waitMs * 2, params.maxDelayMs);
  }
  throw new Error(`Timed out waiting for ${params.url}`);
}
