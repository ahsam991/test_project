import { Controller, Get, Post, Body, Param, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ScraperQueueService, ScraperJobData } from './services/scraper-queue.service';
import { PrismaService } from '../../common/prisma/prisma.service';

@ApiTags('scraper')
@Controller('scraper')
export class ScraperController {
  constructor(
    private scraperQueue: ScraperQueueService,
    private prisma: PrismaService,
  ) {}

  @Post('crawl/:storeId')
  @ApiOperation({ summary: 'Start a full crawl for a store' })
  async startFullCrawl(@Param('storeId') storeId: string) {
    return this.scraperQueue.addJob({
      storeId,
      type: 'FULL_CRAWL',
    });
  }

  @Post('price-check/:storeId')
  @ApiOperation({ summary: 'Start price check for a store' })
  async startPriceCheck(@Param('storeId') storeId: string) {
    return this.scraperQueue.addJob({
      storeId,
      type: 'PRICE_CHECK',
    }, 1); // Higher priority
  }

  @Post('product/:productId')
  @ApiOperation({ summary: 'Update a specific product' })
  async updateProduct(@Body('storeId') storeId: string, @Body('productId') productId: string) {
    return this.scraperQueue.addJob({
      storeId,
      type: 'PRODUCT_UPDATE',
      productId,
    }, 2); // Even higher priority
  }

  @Post('category/:storeId')
  @ApiOperation({ summary: 'Crawl a specific category' })
  async crawlCategory(
    @Param('storeId') storeId: string,
    @Body('category') category: string,
  ) {
    return this.scraperQueue.addJob({
      storeId,
      type: 'CATEGORY_CRAWL',
      category,
    });
  }

  @Post('deals/:storeId')
  @ApiOperation({ summary: 'Crawl deals for a store' })
  async crawlDeals(@Param('storeId') storeId: string) {
    return this.scraperQueue.addJob({
      storeId,
      type: 'DEAL_CRAWL',
    }, 1);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get queue statistics' })
  async getStats() {
    return this.scraperQueue.getQueueStats();
  }

  @Get('jobs')
  @ApiOperation({ summary: 'Get all scraper jobs' })
  async getJobs() {
    return this.prisma.scraperJob.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
  }

  @Get('jobs/:id')
  @ApiOperation({ summary: 'Get a specific job' })
  async getJob(@Param('id', ParseUUIDPipe) id: string) {
    return this.prisma.scraperJob.findUnique({
      where: { id },
      include: {
        logs: {
          orderBy: { createdAt: 'desc' },
          take: 50,
        },
      },
    });
  }

  @Post('drain')
  @ApiOperation({ summary: 'Drain the queue' })
  async drainQueue() {
    return this.scraperQueue.drainQueue();
  }
}
