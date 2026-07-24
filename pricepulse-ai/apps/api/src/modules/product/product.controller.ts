import { Controller, Get, Post, Put, Delete, Body, Param, Query, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Public } from '../../decorators/public.decorator';
import { ProductRepository } from './repository/product.repository';
import { CreateProductDto, UpdateProductDto, FindProductsDto } from './dto/product.dto';

@ApiTags('products')
@Controller('products')
export class ProductController {
  constructor(private productRepository: ProductRepository) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Search and filter products' })
  async findProducts(@Query() filters: FindProductsDto) {
    return this.productRepository.findMany(filters);
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Get product by ID' })
  async getProduct(@Param('id', ParseUUIDPipe) id: string) {
    const product = await this.productRepository.findById(id);
    if (!product) {
      throw new Error('Product not found');
    }
    
    const stats = await this.productRepository.getPriceStats(id);
    const similar = await this.productRepository.findSimilarProducts(id);
    
    return {
      ...product,
      priceStats: stats,
      similarProducts: similar,
    };
  }

  @Post()
  @ApiOperation({ summary: 'Create a new product' })
  async createProduct(@Body() dto: CreateProductDto) {
    return this.productRepository.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a product' })
  async updateProduct(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateProductDto,
  ) {
    return this.productRepository.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a product' })
  async deleteProduct(@Param('id', ParseUUIDPipe) id: string) {
    return this.productRepository.delete(id);
  }

  @Get(':id/price-history')
  @ApiOperation({ summary: 'Get product price history statistics' })
  async getPriceStats(@Param('id', ParseUUIDPipe) id: string) {
    return this.productRepository.getPriceStats(id);
  }

  @Get(':id/similar')
  @ApiOperation({ summary: 'Get similar products' })
  async getSimilarProducts(@Param('id', ParseUUIDPipe) id: string) {
    return this.productRepository.findSimilarProducts(id);
  }
}
