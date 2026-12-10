import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Observable, tap } from 'rxjs';

import { REVALIDATE_TAG_KEY } from './revalidation.decorator';
import { REVALIDATE_EVENT, RevalidateTag } from './revalidation.events';

const MUTATION_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

@Injectable()
export class RevalidationInterceptor implements NestInterceptor {
  public constructor(
    private readonly reflector: Reflector,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  public intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const tag = this.reflector.getAllAndOverride<RevalidateTag | undefined>(REVALIDATE_TAG_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    const request = context.switchToHttp().getRequest<{ method: string }>();
    const shouldRevalidate = tag !== undefined && MUTATION_METHODS.has(request.method);

    return next.handle().pipe(
      tap(() => {
        if (shouldRevalidate) {
          this.eventEmitter.emit(REVALIDATE_EVENT, { tag });
        }
      }),
    );
  }
}
