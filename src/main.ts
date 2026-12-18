import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe, RequestMethod } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v1', {
    exclude: [
      { path: 'auth/token', method: RequestMethod.POST },
      { path: 'health', method: RequestMethod.GET },
    ],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: false,
    }),
  );

  app.enableCors({
    origin: process.env.CORS_ORIGIN || '*',
  });

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Natural Beauty API')
    .setDescription(
      'REST API for the Natural Beauty Salon application. ' +
        'All endpoints require a JWT token obtained from POST /auth/token (expires in 120 seconds) ' +
        'sent in the Authorization query parameter.',
    )
    .setVersion('1.0')
    .addServer('/')
    .build();

  const swaggerUiVersion = '5.35.0';
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document, {
    customCssUrl: `https://cdn.jsdelivr.net/npm/swagger-ui-dist@${swaggerUiVersion}/swagger-ui.css`,
    customJs: [
      `https://cdn.jsdelivr.net/npm/swagger-ui-dist@${swaggerUiVersion}/swagger-ui-bundle.js`,
      `https://cdn.jsdelivr.net/npm/swagger-ui-dist@${swaggerUiVersion}/swagger-ui-standalone-preset.js`,
    ],
    customfavIcon: `https://cdn.jsdelivr.net/npm/swagger-ui-dist@${swaggerUiVersion}/favicon-32x32.png`,
    swaggerOptions: { persistAuthorization: true },
  });

  const port = Number(process.env.PORT || 4000);
  await app.listen(port);

  console.log(`Application running on: http://localhost:${port}`);
  console.log(`Swagger UI available at: http://localhost:${port}/docs`);
}

bootstrap();
