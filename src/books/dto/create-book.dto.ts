import {
  IsString,
  IsNumber,
  IsOptional,
  IsUrl,
  Matches,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateBookDto {
  @ApiProperty({
    description: 'Name of the book',
    example: 'The Great Gatsby',
  })
  @IsString()
  bookName: string;

  @ApiProperty({
    description: 'Name of the author',
    example: 'F. Scott Fitzgerald',
  })
  @IsString()
  authorName: string;

  @ApiPropertyOptional({
    description: 'Price of the book (optional)',
    example: 700,
  })
  @IsOptional()
  @IsNumber()
  price?: number;

  @ApiPropertyOptional({
    description: 'Discount price of the book (optional, should be <= price)',
    example: 650,
  })
  @IsOptional()
  @IsNumber()
  discountPrice?: number;

  @ApiPropertyOptional({
    description: 'Description of the book (optional)',
    example: 'A classic novel set in the Jazz Age...',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    description: 'Total number of pages (optional)',
    example: 180,
  })
  @IsOptional()
  @IsNumber()
  totalPages?: number;

  @ApiPropertyOptional({
    description: 'Publication/Publisher name (optional)',
    example: 'Scribner',
  })
  @IsOptional()
  @IsString()
  publicationName?: string;

  @ApiProperty({
    description: 'WhatsApp number for contact (default: 01821738855)',
    example: '01821738855',
  })
  @IsOptional()
  @Matches(/^\d{10,15}$/, {
    message: 'WhatsApp number must be 10-15 digits',
  })
  whatsappNumber?: string;

  @ApiProperty({
    description: 'URL of the book image',
    example: 'https://example.com/book-cover.jpg',
  })
  @IsUrl()
  imageUrl: string;
}
