import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { patchNestJsSwagger } from 'nestjs-zod';

export const SWAGGER_PATH = 'docs';

export function setupSwagger(app: INestApplication): void {
  patchNestJsSwagger();

  const config = new DocumentBuilder()
    .setTitle('sandravela.co API')
    .setDescription('API REST para el sitio público y panel administrador de sandravela.co')
    .setVersion('1.0.0')
    .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }, 'jwt')
    .addCookieAuth('refresh_token')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup(SWAGGER_PATH, app, document);
}
