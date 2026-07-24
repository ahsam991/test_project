import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Queue, Worker, Job } from 'bullmq';
import { PrismaService } from '../../common/prisma/prisma.service';

export interface ScraperJobData {
  storeId: string;
  type: 'FULL_CRAWL' | 'PRODUCT_UPDATE' | 'PRICE_CHECK' | 'CATEGORY_CRAWL' | 'DEAL_CRAWL';
  url?: string;
  productId?: string;
  category?: string;
}

@Injectable()
export class ScraperQueueService implements OnModuleInit {
  private queue: Queue<ScraperJobData>;
  private worker: Worker<ScraperJobData, any>;

  constructor(
    private configService: ConfigService,
    private prisma: PrismaService,
  ) {
    const connection = {
      host: this.configService.get('REDIS_HOST', 'localhost'),
      port: parseInt(this.configService.get('REDIS_PORT', '6379')),
    };

    this.queue = new Queue<ScraperJobData>('scraper-jobs', { connection });

    this.worker = new Worker<ScraperJobData, any>(
      'scraper-jobs',
      async (job) => this.processJob(job),
      { connection },
    );

    this.worker.on('completed', (job) => {
      console.log(`Job ${job.id} completed`);
      this.updateJobStatus(job.id as string, 'COMPLETED', job.returnvalue);
    });

    this.worker.on('failed', (job, error) => {
      console.error(`Job ${job?.id} failed:`, error);
      if (job) {
        this.updateJobStatus(job.id as string, 'FAILED', { error: error.message });
      }
    });
  }

  async onModuleInit() {
    // Process any pending jobs from database
    await this.processPendingJobs();
  }

  async addJob(data: ScraperJobData, priority = 0): Promise<any> {
    const job = await this.prisma.scraperJob.create({
      data: {
        storeId: data.storeId,
        type: data.type,
        status: 'PENDING',
        priority,
        url: data.url,
        productId: data.productId,
        category: data.category,
      },
    });

    await this.queue.add(
      `scraper-${job.id}`,
      { ...data, jobId: job.id },
      {
        priority,
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 2000,
        },
      },
    );

    return job;
  }

  async addBulkJob(jobs: ScraperJobData[]): Promise<any[]> {
    const createdJobs = await this.prisma.$transaction(
      jobs.map((data) =>
        this.prisma.scraperJob.create({
          data: {
            storeId: data.storeId,
            type: data.type,
            status: 'PENDING',
            url: data.url,
            productId: data.productId,
            category: data.category,
          },
        }),
      ),
    );

    await this.queue.addBulk(
      createdJobs.map((job, index) => ({
        name: `scraper-${job.id}`,
        data: { ...jobs[index], jobId: job.id },
        opts: { priority: 0, attempts: 3 },
      })),
    );

    return createdJobs;
  }

  async getQueueStats() {
    const [waiting, active, completed, failed] = await Promise.all([
      this.queue.getWaitingCount(),
      this.queue.getActiveCount(),
      this.queue.getCompletedCount(),
      this.queue.getFailedCount(),
    ]);

    return { waiting, active, completed, failed };
  }

  async drainQueue() {
    await this.queue.drain();
  }

  async close() {
    await this.worker.close();
    await this.queue.close();
  }

  private async processJob(job: Job<ScraperJobData>) {
    const { jobId, storeId, type, url, productId, category } = job.data;

    // Update job status to RUNNING
    await this.updateJobStatus(jobId, 'RUNNING');

    // Log job start
    await this.prisma.scraperLog.create({
      data: {
        jobId,
        storeId,
        level: 'INFO',
        message: `Starting ${type} job`,
        metadata: { url, productId, category },
      },
    });

    // Here you would call your actual scraper service
    // For now, we'll simulate the scraping process
    const result = await this.simulateScrape(type, url);

    return result;
  }

  private async simulateScrape(type: string, url?: string): Promise<any> {
    // Simulate scraping delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    return {
      success: true,
      type,
      url,
      timestamp: new Date().toISOString(),
      productsFound: Math.floor(Math.random() * 100),
    };
  }

  private async updateJobStatus(
    jobId: string,
    status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'RETRY',
    result?: any,
  ) {
    await this.prisma.scraperJob.update({
      where: { id: jobId.replace('scraper-', '') },
      data: {
        status,
        result: result ? JSON.stringify(result) : null,
        completedAt: status === 'COMPLETED' || status === 'FAILED' ? new Date() : null,
        startedAt: status === 'RUNNING' ? new Date() : undefined,
      },
    });
  }

  private async processPendingJobs() {
    const pendingJobs = await this.prisma.scraperJob.findMany({
      where: { status: 'PENDING' },
      orderBy: { priority: 'desc' },
      take: 100,
    });

    for (const job of pendingJobs) {
      await this.queue.add(
        `scraper-${job.id}`,
        {
          storeId: job.storeId,
          type: job.type,
          jobId: job.id,
          url: job.url,
          productId: job.productId,
          category: job.category,
        },
        { priority: job.priority, attempts: 3 },
      );
    }
  }
}
