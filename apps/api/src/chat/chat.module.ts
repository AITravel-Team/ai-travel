import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { TravelModule } from '../travel/travel.module';
import { TravelService } from '../travel/travel.service';
import { ChatController } from './chat.controller';
import { ChatService, chatLimits, configuredChatProvider } from './chat.service';
import { loadEditorialFile } from './poi-editorial';

@Module({
  imports: [AuthModule, TravelModule],
  controllers: [ChatController],
  providers: [
    {
      provide: ChatService,
      inject: [TravelService],
      useFactory: (travel: TravelService) => {
        // Preload POI editorial content and the catalog prompt block once at startup.
        const service = new ChatService(
          travel,
          configuredChatProvider(),
          chatLimits(),
          Date.now,
          loadEditorialFile(),
        );
        void service.warm();
        return service;
      },
    },
  ],
})
export class ChatModule {}
