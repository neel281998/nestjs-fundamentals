import { NestFactory } from '@nestjs/core';
import { ValidationPipe, type INestApplication } from '@nestjs/common';
import { AppModule } from './app.module.js';

function configureApp(app: INestApplication): void {
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
}

let cachedApp: INestApplication | undefined;

async function getApp(): Promise<INestApplication> {
  if (!cachedApp) {
    cachedApp = await NestFactory.create(AppModule);
    configureApp(cachedApp);
    await cachedApp.init();
  }
  return cachedApp;
}

export default async function handler(req: unknown, res: unknown) {
  const app = await getApp();
  const instance = app.getHttpAdapter().getInstance() as (
    req: unknown,
    res: unknown,
  ) => unknown;
  return instance(req, res);
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  configureApp(app);
  await app.listen(process.env.PORT ?? 3000);
}

if (!process.env.VERCEL) {
  void bootstrap();
}
