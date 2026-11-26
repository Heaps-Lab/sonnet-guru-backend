import {
  IsString,
  IsNumber,
  IsOptional,
  IsUrl,
  Matches,
} from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateBookDto {
  @ApiPropertyOptional({
    description: 'Name of the book',
    example: 'The Great Gatsby',
  })
  @IsOptional()
  @IsString()
  bookName?: string;

  @ApiPropertyOptional({
    description: 'Name of the author',
    example: 'F. Scott Fitzgerald',
  })
  @IsOptional()
  @IsString()
  authorName?: string;

  @ApiPropertyOptional({
    description: 'Price of the book',
    example: 700,
  })
  @IsOptional()
  @IsNumber()
  price?: number;

  @ApiPropertyOptional({
    description: 'Discount price of the book (should be <= price)',
    example: 650,
  })
  @IsOptional()
  @IsNumber()
  discountPrice?: number;

  @ApiPropertyOptional({
    description: 'Description of the book',
    example: 'A classic novel set in the Jazz Age...',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    description: 'Total number of pages',
    example: 180,
  })
  @IsOptional()
  @IsNumber()
  totalPages?: number;

  @ApiPropertyOptional({
    description: 'Publication/Publisher name',
    example: 'Scribner',
  })
  @IsOptional()
  @IsString()
  publicationName?: string;

  @ApiPropertyOptional({
    description: 'WhatsApp number for contact',
    example: '01821738855',
  })
  @IsOptional()
  @Matches(/^\d{10,15}$/, {
    message: 'WhatsApp number must be 10-15 digits',
  })
  whatsappNumber?: string;

  @ApiPropertyOptional({
    description: 'URL of the book image',
    example: 'https://example.com/book-cover.jpg',
  })
  @IsOptional()
  @IsUrl()
  imageUrl?: string;

  @ApiPropertyOptional({
    description: 'Is the book active',
    example: true,
  })
  @IsOptional()
  isActive?: boolean;
}
