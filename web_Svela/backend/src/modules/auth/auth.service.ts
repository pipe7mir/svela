import { createHash, randomBytes } from 'node:crypto';

import { HttpException, HttpStatus, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';


import { AuthSecurityService } from './auth-security.service';
import { AuthRepository } from './auth.repository';
import { toUserResponse } from '../users/users.mapper';

import type { User } from '@prisma/client';
import type { AuthTokens, LoginDto, UserResponse } from '@sandravela/contracts';

const REFRESH_TOKEN_BYTES = 48;
const REFRESH_TTL_DAYS = 7;
const MS_PER_DAY = 86_400_000;

export interface LoginResult {
  tokens: AuthTokens;
  refreshToken: string;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  public constructor(
    private readonly authRepository: AuthRepository,
    private readonly authSecurity: AuthSecurityService,
    private readonly jwtService: JwtService,
  ) {}

  public async login(dto: LoginDto): Promise<LoginResult> {
    const email = dto.email.trim().toLowerCase();
    if (this.authSecurity.isLocked(email)) {
      throw new HttpException('Demasiados intentos fallidos. Intenta de nuevo en 15 minutos.', HttpStatus.TOO_MANY_REQUESTS);
    }
    const user = await this.authRepository.findUserByEmail(email);
    if (!user) {
      await this.authSecurity.dummyVerify(dto.password);
      this.authSecurity.recordFailure(email);
      throw new UnauthorizedException('Credenciales inválidas');
    }
    const valid = await argon2.verify(user.passwordHash, dto.password);
    if (!valid) {
      this.authSecurity.recordFailure(email);
      throw new UnauthorizedException('Credenciales inválidas');
    }
    this.authSecurity.clearFailures(email);
    return this.issueTokens(user);
  }

  public async refresh(rawRefreshToken: string | undefined): Promise<LoginResult> {
    if (!rawRefreshToken) {
      throw new UnauthorizedException('Refresh token missing');
    }
    const stored = await this.authRepository.findByTokenHash(this.hashToken(rawRefreshToken));
    if (!stored || stored.user.deletedAt !== null) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
    if (stored.revokedAt !== null) {
      this.logger.warn(`OWASP A07: Refresh token reuse detected for user ${stored.userId}`);
      await this.authRepository.revokeAllForUser(stored.userId);
      throw new UnauthorizedException('Sesión revocada por seguridad');
    }
    if (stored.expiresAt <= new Date()) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
    await this.authRepository.revokeToken(stored.id);
    return this.issueTokens(stored.user);
  }

  public async logout(rawRefreshToken: string | undefined): Promise<void> {
    if (rawRefreshToken) {
      await this.authRepository.revokeByHash(this.hashToken(rawRefreshToken));
    }
  }

  public async getProfile(userId: string): Promise<UserResponse> {
    const user = await this.authRepository.findUserById(userId);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    return toUserResponse(user);
  }

  private async issueTokens(user: User): Promise<LoginResult> {
    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
      role: user.role,
    });
    const refreshToken = randomBytes(REFRESH_TOKEN_BYTES).toString('hex');
    const expiresAt = new Date(Date.now() + REFRESH_TTL_DAYS * MS_PER_DAY);
    await this.authRepository.createRefreshToken({
      userId: user.id,
      tokenHash: this.hashToken(refreshToken),
      expiresAt,
    });
    return {
      tokens: { accessToken, user: toUserResponse(user) },
      refreshToken,
    };
  }

  private hashToken(raw: string): string {
    return createHash('sha256').update(raw).digest('hex');
  }
}
