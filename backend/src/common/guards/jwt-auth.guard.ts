import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<{
      headers?: { authorization?: string };
      method?: string;
      url?: string;
    }>();
    const authorization = request.headers?.authorization;
    const token = authorization?.startsWith('Bearer ')
      ? authorization.slice('Bearer '.length)
      : null;

    console.log('[Auth] Authorization header received', {
      method: request.method,
      url: request.url,
      hasAuthorizationHeader: Boolean(authorization),
      startsWithBearer: authorization?.startsWith('Bearer ') ?? false,
      tokenLength: token?.length ?? 0
    });

    return super.canActivate(context);
  }
}
