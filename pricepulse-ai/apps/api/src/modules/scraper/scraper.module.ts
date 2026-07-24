import { Module } from '@nestjs/common';
import { ScraperController } from './scraper.controller';
import { ScraperQueueService } from './services/scraper-queue.service';

@Module({
  controllers: [ScraperController],
  providers: [ScraperQueueService],
  exports: [ScraperQueueService],
})
export class ScraperModule {}
