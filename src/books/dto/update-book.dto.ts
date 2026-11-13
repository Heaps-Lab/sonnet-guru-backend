import { IsString, IsNumber, IsOptional, IsUrl, Matches } from 'class-validator';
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
    example: 299.99,
  })
  @IsOptional()
  @IsNumber()
  price?: number;

  @ApiPropertyOptional({
    description: 'WhatsApp number for contact (10 digits)',
    example: '9876543210',
  })
  @IsOptional()
  @Matches(/^\d{10}$/, {
    message: 'WhatsApp number must be exactly 10 digits',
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
