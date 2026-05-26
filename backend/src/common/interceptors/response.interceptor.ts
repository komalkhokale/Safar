import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor
} from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, unknown> {
  intercept(context: ExecutionContext, next: CallHandler<T>): Observable<unknown> {
    const request = context.switchToHttp().getRequest();

    return next.handle().pipe(
      map((data) => {
        const message =
          typeof data === 'object' &&
          data !== null &&
          'message' in (data as Record<string, unknown>) &&
          typeof (data as Record<string, unknown>).message === 'string'
            ? ((data as Record<string, unknown>).message as string)
            : '';

        return {
          success: true,
          message,
          path: request.url,
          timestamp: new Date().toISOString(),
          data
        };
      })
    );
  }
}
