import { Injectable, Logger } from '@nestjs/common';
import * as argon2 from 'argon2';

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000;
// Precomputed argon2id hash used to equalize timing when the email does not exist.
const DUMMY_ARGON2_HASH =
  '$argon2id$v=19$m=65536,t=3,p=4$c2FuZHJhdmVsYWR1bW15$8k8R0Y2g3kM3bX9uN8c2N2J5cG1vY2t0b2tlbg';

interface AttemptRecord {
  count: number;
  lockedUntil: number;
  lastAttemptAt: number;
}

@Injectable()
export class AuthSecurityService {
  private readonly logger = new Logger(AuthSecurityService.name);
  private readonly attempts = new Map<string, AttemptRecord>();

  public isLocked(email: string): boolean {
    const key = this.normalize(email);
    const rec = this.attempts.get(key);
    if (!rec) {
      return false;
    }
    const now = Date.now();
    if (rec.lockedUntil > now) {
      return true;
    }
    if (now - rec.lastAttemptAt > LOCKOUT_WINDOW_MS) {
      this.attempts.delete(key);
    }
    return false;
  }

  public recordFailure(email: string): void {
    const key = this.normalize(email);
    const now = Date.now();
    const prev = this.attempts.get(key);
    const count = prev && now - prev.lastAttemptAt <= LOCKOUT_WINDOW_MS ? prev.count + 1 : 1;
    const lockedUntil = count >= MAX_FAILED_ATTEMPTS ? now + LOCKOUT_WINDOW_MS : 0;
    this.attempts.set(key, { count, lockedUntil, lastAttemptAt: now });
    if (lockedUntil > 0) {
      this.logger.warn(`OWASP A07: Temporary login lockout activated after ${String(count)} failed attempts`);
    }
  }

  public clearFailures(email: string): void {
    this.attempts.delete(this.normalize(email));
  }

  public async dummyVerify(password: string): Promise<void> {
    await argon2.verify(DUMMY_ARGON2_HASH, password).catch(() => false);
  }

  private normalize(email: string): string {
    return email.trim().toLowerCase();
  }
}
