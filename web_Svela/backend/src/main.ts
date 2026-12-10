import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { Logger } from 'nestjs-pino';

import { AppModule } from './app.module';
import { EnvConfig, setupSecurity, setupSwagger } from './config';

async function bootstrap(): Promise<void> {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-class-instance-assignment
  const app = await NestFactory.create(AppModule, { rawBody: true });
  app.useLogger(app.get(Logger));

  setupSecurity(app);
  setupSwagger(app);

  const configService = app.get(ConfigService<EnvConfig, true>);
  const port = configService.get('PORT', { infer: true });
  await app.listen(port);
}

void bootstrap();
