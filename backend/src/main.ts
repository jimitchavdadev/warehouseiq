import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: ['http://127.0.0.1:4213', 'http://localhost:4213'] });
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
  const port = Number(process.env.BACKEND_PORT ?? 4113);
  await app.listen(port, '0.0.0.0');
  console.log(`WarehouseIQ API listening on http://127.0.0.1:${port}/api/v1`);
}
bootstrap();
