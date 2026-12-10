import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { LoggerModule } from 'nestjs-pino';

import { CacheControlInterceptor, HttpExceptionFilter, JwtAuthGuard, RolesGuard } from './common';
import { validateEnv } from './config';
import { HealthModule } from './health/health.module';
import { AuthModule } from './modules/auth';
import { DashboardModule } from './modules/dashboard';
import { FaqsModule } from './modules/faqs';
import { HomeModule } from './modules/home';
import { LeadsModule } from './modules/leads';
import { MediaModule } from './modules/media';
import { PaymentsModule } from './modules/payments';
import { PlansModule } from './modules/plans';
import { PostsModule } from './modules/posts';
import { PromotionsModule } from './modules/promotions';
import { RevalidationInterceptor, RevalidationModule } from './modules/revalidation';
import { ServicesModule } from './modules/services';
import { SettingsModule } from './modules/settings';
import { TestimonialsModule } from './modules/testimonials';
import { UsersModule } from './modules/users';
import { WhatsAppModule } from './modules/whatsapp';
import { PrismaModule } from './prisma';

const GLOBAL_THROTTLE_TTL_MS = 60_000;
const GLOBAL_THROTTLE_LIMIT = 120;

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
      validate: validateEnv,
    }),
    LoggerModule.forRoot({
      pinoHttp: {
        redact: [
          'req.headers.authorization',
          'req.headers.cookie',
          'req.body.password',
          'req.body.name',
          'req.body.contact',
          'req.body.message',
          'req.body.customerEmail',
          'req.body.customerName',
          'req.body.phoneNumber',
        ],
        autoLogging: process.env.NODE_ENV !== 'test',
      },
    }),
    ThrottlerModule.forRoot([{ ttl: GLOBAL_THROTTLE_TTL_MS, limit: GLOBAL_THROTTLE_LIMIT }]),
    ScheduleModule.forRoot(),
    EventEmitterModule.forRoot(),
    PrismaModule,
    HealthModule,
    RevalidationModule,
    AuthModule,
    UsersModule,
    PromotionsModule,
    ServicesModule,
    PlansModule,
    TestimonialsModule,
    PostsModule,
    FaqsModule,
    MediaModule,
    SettingsModule,
    HomeModule,
    LeadsModule,
    DashboardModule,
    WhatsAppModule,
    PaymentsModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_FILTER, useClass: HttpExceptionFilter },
    { provide: APP_INTERCEPTOR, useClass: CacheControlInterceptor },
    { provide: APP_INTERCEPTOR, useClass: RevalidationInterceptor },
  ],
})
export class AppModule {}
