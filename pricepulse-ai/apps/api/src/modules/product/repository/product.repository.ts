import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { CreateProductDto, UpdateProductDto, FindProductsDto } from './dto/product.dto';

@Injectable()
export class ProductRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateProductDto) {
    return this.prisma.product.create({ data });
  }

  async findById(id: string) {
    return this.prisma.product.findUnique({
      where: { id },
      include: {
        store: true,
        category: true,
        brand: true,
        variants: true,
        priceHistory: {
          orderBy: { recordedAt: 'desc' },
          take: 100,
        },
      },
    });
  }

  async findBySlug(slug: string) {
    return this.prisma.product.findUnique({
      where: { slug },
      include: {
        store: true,
        category: true,
        brand: true,
        variants: true,
        priceHistory: {
          orderBy: { recordedAt: 'desc' },
          take: 100,
        },
      },
    });
  }

  async findMany(filters: FindProductsDto) {
    const {
      search,
      categoryId,
      brandId,
      storeId,
      minPrice,
      maxPrice,
      availability,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 20,
    } = filters;

    const where: any = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { sku: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (categoryId) where.categoryId = categoryId;
    if (brandId) where.brandId = brandId;
    if (storeId) where.storeId = storeId;
    if (availability) where.availability = availability;

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice);
      if (maxPrice) where.price.lte = parseFloat(maxPrice);
    }

    const [products, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        include: {
          store: { select: { name: true, slug: true, logo: true } },
          category: { select: { name: true, slug: true } },
          brand: { select: { name: true, slug: true } },
        },
        orderBy: { [sortBy]: sortOrder },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.product.count({ where }),
    ]);

    return {
      data: products,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async update(id: string, data: UpdateProductDto) {
    return this.prisma.product.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return this.prisma.product.delete({
      where: { id },
    });
  }

  async recordPriceHistory(productId: string, price: number, oldPrice?: number | null, discount?: number | null) {
    return this.prisma.priceHistory.create({
      data: {
        productId,
        price,
        oldPrice,
        discount,
      },
    });
  }

  async getPriceStats(productId: string) {
    const history = await this.prisma.priceHistory.findMany({
      where: { productId },
      orderBy: { recordedAt: 'asc' },
    });

    if (history.length === 0) {
      return null;
    }

    const prices = history.map((h) => parseFloat(h.price.toString()));
    const currentPrice = prices[prices.length - 1];
    const lowestPrice = Math.min(...prices);
    const highestPrice = Math.max(...prices);
    const averagePrice = prices.reduce((a, b) => a + b, 0) / prices.length;

    // Calculate period lows
    const now = new Date();
    const thirtyDaysAgo = new Date(now.setDate(now.getDate() - 30));
    const ninetyDaysAgo = new Date(now.setDate(now.getDate() - 90));
    const threeSixtyFiveDaysAgo = new Date(now.setDate(now.getDate() - 365));

    const last30Days = history.filter((h) => h.recordedAt >= thirtyDaysAgo).map((h) => parseFloat(h.price.toString()));
    const last90Days = history.filter((h) => h.recordedAt >= ninetyDaysAgo).map((h) => parseFloat(h.price.toString()));
    const last365Days = history.filter((h) => h.recordedAt >= threeSixtyFiveDaysAgo).map((h) => parseFloat(h.price.toString()));

    return {
      currentPrice,
      lowestPrice,
      highestPrice,
      averagePrice,
      lowestPrice30Days: last30Days.length > 0 ? Math.min(...last30Days) : null,
      lowestPrice90Days: last90Days.length > 0 ? Math.min(...last90Days) : null,
      lowestPrice365Days: last365Days.length > 0 ? Math.min(...last365Days) : null,
      priceChangePercentage: ((currentPrice - prices[0]) / prices[0]) * 100,
      isHistoricalLow: currentPrice === lowestPrice,
    };
  }

  async findSimilarProducts(productId: string, limit = 5) {
    const product = await this.findById(productId);
    if (!product) return [];

    return this.prisma.product.findMany({
      where: {
        id: { not: productId },
        OR: [
          { categoryId: product.categoryId },
          { brandId: product.brandId },
        ],
      },
      include: {
        store: { select: { name: true, slug: true } },
        brand: { select: { name: true, slug: true } },
      },
      take: limit,
    });
  }
}
