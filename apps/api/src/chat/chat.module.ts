import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { TravelModule } from '../travel/travel.module';
import { TravelService } from '../travel/travel.service';
import { ChatController } from './chat.controller';
import { ChatService, chatLimits, configuredChatProvider } from './chat.service';

@Module({
  imports: [AuthModule, TravelModule],
  controllers: [ChatController],
  providers: [
    {
      provide: ChatService,
      inject: [TravelService],
      useFactory: (travel: TravelService) =>
        new ChatService(travel, configuredChatProvider(), chatLimits()),
    },
  ],
})
export class ChatModule {}
