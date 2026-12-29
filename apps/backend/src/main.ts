import type { NestExpressApplication } from '@nestjs/platform-express';
import session from 'express-session';
import { NestFactory } from '@nestjs/core';
import connectPgSimple from 'connect-pg-simple';

import { AppModule } from './app.module';
import { DatabaseService } from './database/database.service';
import { getSessionConfig } from './config/session.config';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useBodyParser('json', { limit: '512kb' });

  app.setGlobalPrefix('api');
  if (process.env.VERCEL === '1') {
    app.getHttpAdapter().getInstance().set('trust proxy', 1);
  }
  app.enableShutdownHooks();

  const database = app.get(DatabaseService);

  const PgStore = connectPgSimple(session);

  const store = new PgStore({
    pool: database.db.$client,
    createTableIfMissing: false,
  });

  app.use(
    session({
      ...getSessionConfig(),
      store,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
