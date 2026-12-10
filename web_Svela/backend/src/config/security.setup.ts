import { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { ZodValidationPipe } from 'nestjs-zod';

import type { EnvConfig } from './env.schema';

export function setupSecurity(app: INestApplication): void {
  const configService = app.get(ConfigService<EnvConfig, true>);
  const webUrl = configService.get('WEB_URL', { infer: true });

  app.use(helmet());
  app.use(cookieParser());
  app.enableCors({
    origin: webUrl,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });
  app.useGlobalPipes(new ZodValidationPipe());
}
