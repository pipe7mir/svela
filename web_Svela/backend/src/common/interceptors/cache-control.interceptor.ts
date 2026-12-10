import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';

import { PUBLIC_CACHE_SECONDS_KEY } from '../decorators/cache-public.decorator';

interface HeaderSetterResponse {
  setHeader(name: string, value: string): void;
}

@Injectable()
export class CacheControlInterceptor implements NestInterceptor {
  public constructor(private readonly reflector: Reflector) {}

  public intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const seconds = this.reflector.getAllAndOverride<number | undefined>(
      PUBLIC_CACHE_SECONDS_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (seconds !== undefined && seconds > 0) {
      const response = context.switchToHttp().getResponse<HeaderSetterResponse>();
      response.setHeader('Cache-Control', `public, max-age=${String(seconds)}, s-maxage=${String(seconds)}`);
    }
    return next.handle();
  }
}
