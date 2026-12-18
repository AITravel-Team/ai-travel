import { Body, Controller, HttpCode, Inject, Post, UseGuards } from '@nestjs/common';
import { AuthGuard, CurrentUser } from '../auth/auth.guard';
import type { AuthenticatedUser } from '../auth/auth.service';
import { apiError } from '../travel/travel.service';
import { ChatService, parseChatRequest } from './chat.service';

@Controller('v1/chat')
export class ChatController {
  constructor(@Inject(ChatService) private readonly chat: ChatService) {}

  @Post('messages')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  ask(@Body() body: unknown, @CurrentUser() user: AuthenticatedUser) {
    const request = parseChatRequest(body);
    if (!request) apiError(422, 'INPUT_INVALID');
    return this.chat.ask(user.userId, request);
  }
}
