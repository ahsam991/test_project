import { Module } from '@nestjs/common';
import { ProductController } from './product.controller';
import { ProductRepository } from './repository/product.repository';

@Module({
  controllers: [ProductController],
  providers: [ProductRepository],
  exports: [ProductRepository],
})
export class ProductModule {}
