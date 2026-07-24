import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Security
  app.use(helmet());
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3001',
    credentials: true,
  });

  // Global prefix
  app.setGlobalPrefix('api');

  // Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Swagger documentation
  const configService = app.get(ConfigService);
  const config = new DocumentBuilder()
    .setTitle('PricePulse AI API')
    .setDescription('Bangladesh\'s Intelligent Price Comparison & Deal Discovery Platform API')
    .setVersion('1.0')
    .addTag('auth', 'Authentication endpoints')
    .addTag('users', 'User management')
    .addTag('products', 'Product catalog and search')
    .addTag('stores', 'Store management')
    .addTag('categories', 'Category management')
    .addTag('brands', 'Brand management')
    .addTag('deals', 'Deals and offers')
    .addTag('coupons', 'Coupon codes')
    .addTag('watchlist', 'User watchlist')
    .addTag('notifications', 'User notifications')
    .addTag('subscriptions', 'Subscription management')
    .addTag('analytics', 'Analytics and insights')
    .addTag('scraper', 'Scraper operations')
    .addTag('ai', 'AI features')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  // Port
  const port = configService.get('API_PORT') || 3000;
  await app.listen(port);
  
  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 API Documentation: http://localhost:${port}/docs`);
}

bootstrap();
