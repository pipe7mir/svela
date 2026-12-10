import { Body, Controller, Get, Header, HttpCode, HttpStatus, Post, Req, Res } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';

import { AuthService } from './auth.service';
import { AuthenticatedUser, CurrentUser, Public } from '../../common';
import { LoginDto } from './dto/login.dto';

import type { EnvConfig } from '../../config';
import type { AuthTokens, UserResponse } from '@sandravela/contracts';

const REFRESH_COOKIE_NAME = 'refresh_token';
const REFRESH_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const LOGIN_RATE_LIMIT = 5;
const REFRESH_RATE_LIMIT = 15;
const RATE_TTL_MS = 60_000;

interface CookieRequest {
  cookies?: Record<string, unknown>;
}

interface CookieOptions {
  httpOnly: boolean;
  secure: boolean;
  sameSite: 'strict';
  path: string;
  maxAge: number;
}

interface CookieResponse {
  cookie(name: string, val: string, options: CookieOptions): void;
  clearCookie(name: string, options: { path: string }): void;
}

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  public constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService<EnvConfig, true>,
  ) {}

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: LOGIN_RATE_LIMIT, ttl: RATE_TTL_MS } })
  @Header('Cache-Control', 'no-store, no-cache, must-revalidate, private')
  @Header('Pragma', 'no-cache')
  @ApiOperation({ summary: 'Iniciar sesión y obtener access token + cookie refresh' })
  public async login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) res: CookieResponse,
  ): Promise<AuthTokens> {
    const result = await this.authService.login(dto);
    this.setRefreshCookie(res, result.refreshToken);
    return result.tokens;
  }

  @Public()
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: REFRESH_RATE_LIMIT, ttl: RATE_TTL_MS } })
  @Header('Cache-Control', 'no-store, no-cache, must-revalidate, private')
  @ApiCookieAuth(REFRESH_COOKIE_NAME)
  @ApiOperation({ summary: 'Rotar refresh token y obtener nuevo access token' })
  public async refresh(
    @Req() req: CookieRequest,
    @Res({ passthrough: true }) res: CookieResponse,
  ): Promise<AuthTokens> {
    const rawToken = this.extractCookie(req);
    const result = await this.authService.refresh(rawToken);
    this.setRefreshCookie(res, result.refreshToken);
    return result.tokens;
  }

  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiBearerAuth('jwt')
  @ApiOperation({ summary: 'Cerrar sesión y revocar refresh token' })
  public async logout(
    @Req() req: CookieRequest,
    @Res({ passthrough: true }) res: CookieResponse,
  ): Promise<void> {
    await this.authService.logout(this.extractCookie(req));
    res.clearCookie(REFRESH_COOKIE_NAME, { path: '/auth' });
  }

  @Get('me')
  @Header('Cache-Control', 'no-store, no-cache, must-revalidate, private')
  @ApiBearerAuth('jwt')
  @ApiOperation({ summary: 'Obtener perfil del usuario autenticado' })
  public async me(@CurrentUser() user: AuthenticatedUser): Promise<UserResponse> {
    return this.authService.getProfile(user.id);
  }

  private extractCookie(req: CookieRequest): string | undefined {
    const value = req.cookies?.[REFRESH_COOKIE_NAME];
    return typeof value === 'string' ? value : undefined;
  }

  private setRefreshCookie(res: CookieResponse, token: string): void {
    const isProd = this.configService.get('NODE_ENV', { infer: true }) === 'production';
    res.cookie(REFRESH_COOKIE_NAME, token, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'strict',
      path: '/auth',
      maxAge: REFRESH_MAX_AGE_MS,
    });
  }
}
