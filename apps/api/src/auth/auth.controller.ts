import { Body, Controller, Get, HttpCode, Inject, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { apiError } from '../travel/travel.service';
import { AuthGuard, CurrentUser, authStorage } from './auth.guard';
import { AuthService, parseCredentials, type AuthenticatedUser } from './auth.service';

@Controller('v1/auth')
export class AuthController {
  constructor(@Inject(AuthService) private readonly auth: AuthService) {}

  @Post('register')
  @HttpCode(201)
  register(@Body() body: unknown) {
    const credentials = parseCredentials(body);
    if (!credentials) apiError(422, 'INPUT_INVALID');
    return authStorage(() => this.auth.register(credentials));
  }

  @Post('login')
  @HttpCode(200)
  login(@Body() body: unknown, @Req() request: Request) {
    const credentials = parseCredentials(body);
    // Same generic error as a wrong password: input shape must not reveal account rules per user.
    if (!credentials) apiError(401, 'INVALID_CREDENTIALS');
    return authStorage(() => this.auth.login(credentials, request.ip ?? 'unknown'));
  }

  @Post('logout')
  @HttpCode(204)
  @UseGuards(AuthGuard)
  async logout(@CurrentUser() user: AuthenticatedUser): Promise<void> {
    await authStorage(() => this.auth.logout(user));
  }

  @Get('me')
  @UseGuards(AuthGuard)
  me(@CurrentUser() user: AuthenticatedUser) {
    return { user: { username: user.username } };
  }
}
