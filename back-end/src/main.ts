import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);
    await app.listen(process.env.PORT ?? 65000, '127.0.0.1');
  } catch (err) {
    const fs = require('fs');
    fs.appendFileSync('server-error.log', err.stack || err.toString());
  }
}
bootstrap();