import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { ScheduleModule } from '@nestjs/schedule';
import { PrismaModule } from './common/prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { ProductModule } from './modules/product/product.module';
import { StoreModule } from './modules/store/store.module';
import { CategoryModule } from './modules/category/category.module';
import { BrandModule } from './modules/brand/brand.module';
import { DealModule } from './modules/deal/deal.module';
import { CouponModule } from './modules/coupon/coupon.module';
import { WatchlistModule } from './modules/watchlist/watchlist.module';
import { NotificationModule } from './modules/notification/notification.module';
import { SubscriptionModule } from './modules/subscription/subscription.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { ScraperModule } from './modules/scraper/scraper.module';
import { AiModule } from './modules/ai/ai.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),

    // Rate Limiting
    ThrottlerModule.forRoot([
      {
        ttl: parseInt(process.env.RATE_LIMIT_TTL || '60'),
        limit: parseInt(process.env.RATE_LIMIT_MAX || '100'),
      },
    ]),

    // Scheduled Jobs
    ScheduleModule.forRoot(),

    // Database
    PrismaModule,

    // Feature Modules
    AuthModule,
    UserModule,
    ProductModule,
    StoreModule,
    CategoryModule,
    BrandModule,
    DealModule,
    CouponModule,
    WatchlistModule,
    NotificationModule,
    SubscriptionModule,
    AnalyticsModule,
    ScraperModule,
    AiModule,
  ],
})
export class AppModule {}
