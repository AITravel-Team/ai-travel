import {
  HttpException,
  Inject,
  Injectable,
  createParamDecorator,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import type { Request } from 'express';
import { apiError } from '../travel/travel.service';
import { AuthService, type AuthenticatedUser } from './auth.service';

type AuthedRequest = Request & { authUser?: AuthenticatedUser };

/** Converts storage failures to a retryable 503 without leaking driver details. */
export async function authStorage<T>(work: () => Promise<T>): Promise<T> {
  try {
    return await work();
  } catch (error) {
    if (error instanceof HttpException) throw error;
    apiError(503, 'AUTH_UNAVAILABLE', true);
  }
}

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(@Inject(AuthService) private readonly auth: AuthService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthedRequest>();
    const header = request.headers.authorization;
    const match = typeof header === 'string' ? /^Bearer ([^\s]+)$/.exec(header) : null;
    if (!match) apiError(401, 'SESSION_INVALID');
    request.authUser = await authStorage(() => this.auth.authenticate(match[1]!));
    return true;
  }
}

export const CurrentUser = createParamDecorator(
  (_: unknown, context: ExecutionContext): AuthenticatedUser => {
    const user = context.switchToHttp().getRequest<AuthedRequest>().authUser;
    if (!user) apiError(401, 'SESSION_INVALID');
    return user;
  },
);
