import { IsString, IsOptional, IsNumber, IsEnum, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { AvailabilityStatus } from '@prisma/client';

export class CreateProductDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsString()
  slug: string;

  @ApiProperty({ required: false })
  @IsString()
  description?: string;

  @ApiProperty({ required: false })
  @IsString()
  sku?: string;

  @ApiProperty()
  @IsString()
  storeId: string;

  @ApiProperty({ required: false })
  @IsString()
  categoryId?: string;

  @ApiProperty({ required: false })
  @IsString()
  brandId?: string;

  @ApiProperty()
  @IsNumber()
  price: number;

  @ApiProperty({ required: false })
  @IsNumber()
  oldPrice?: number;

  @ApiProperty({ required: false })
  @IsNumber()
  discount?: number;

  @ApiProperty({ default: 'BDT' })
  @IsString()
  currency?: string;

  @ApiProperty({ enum: AvailabilityStatus, default: AvailabilityStatus.IN_STOCK })
  @IsEnum(AvailabilityStatus)
  availability?: AvailabilityStatus;

  @ApiProperty({ required: false })
  @IsNumber()
  rating?: number;

  @ApiProperty({ required: false })
  @IsNumber()
  reviewCount?: number;

  @ApiProperty({ required: false })
  @IsString()
  imageUrl?: string;

  @ApiProperty({ type: [String], required: false })
  @IsArray()
  images?: string[];

  @ApiProperty({ required: false })
  @IsString()
  url: string;

  @ApiProperty({ required: false })
  @IsArray()
  tags?: string[];
}

export class UpdateProductDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  price?: number;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  oldPrice?: number;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  discount?: number;

  @ApiProperty({ required: false })
  @IsEnum(AvailabilityStatus)
  @IsOptional()
  availability?: AvailabilityStatus;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  imageUrl?: string;

  @ApiProperty({ required: false })
  @IsArray()
  @IsOptional()
  tags?: string[];
}

export class FindProductsDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  categoryId?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  brandId?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  storeId?: string;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  minPrice?: number;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  maxPrice?: number;

  @ApiProperty({ enum: AvailabilityStatus, required: false })
  @IsEnum(AvailabilityStatus)
  @IsOptional()
  availability?: AvailabilityStatus;

  @ApiProperty({ default: 'createdAt' })
  @IsString()
  @IsOptional()
  sortBy?: string;

  @ApiProperty({ default: 'desc' })
  @IsString()
  @IsOptional()
  sortOrder?: 'asc' | 'desc';

  @ApiProperty({ default: 1 })
  @IsNumber()
  @IsOptional()
  page?: number;

  @ApiProperty({ default: 20 })
  @IsNumber()
  @IsOptional()
  limit?: number;
}
