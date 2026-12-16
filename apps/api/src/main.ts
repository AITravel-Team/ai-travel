import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { bodyParser: false });
  const { json } = await import('express');
  app.use(json({ limit: '64kb', strict: true }));
  const origins =
    process.env.CORS_ORIGINS?.split(',')
      .map((v) => v.trim())
      .filter(Boolean) ?? [];
  app.enableCors({ origin: origins, methods: ['GET', 'POST'], credentials: false });
  const port = Number(process.env.PORT ?? 3000);

  await app.listen(port, process.env.HOST ?? '127.0.0.1');
}

void bootstrap();
