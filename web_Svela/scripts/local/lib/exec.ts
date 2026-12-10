import { execSync, spawn, ChildProcess } from 'node:child_process';

export function runCommand(command: string, env?: NodeJS.ProcessEnv): void {
  try {
    execSync(command, {
      stdio: 'inherit',
      env: env ? { ...process.env, ...env } : process.env,
    });
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new Error(`Command failed: "${command}"\n${detail}`);
  }
}

export function runCommandQuiet(command: string): { ok: boolean; stdout: string } {
  try {
    const stdout = execSync(command, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    return { ok: true, stdout: stdout.trim() };
  } catch {
    return { ok: false, stdout: '' };
  }
}

export function spawnBackground(command: string, args: string[]): ChildProcess {
  return spawn(command, args, {
    stdio: 'inherit',
    detached: false,
    env: process.env,
  });
}
