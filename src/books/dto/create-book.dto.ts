import { IsString, IsNumber, IsOptional, IsUrl, Matches } from 'class-validator';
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
    example: 299.99,
  })
  @IsOptional()
  @IsNumber()
  price?: number;

  @ApiProperty({
    description: 'WhatsApp number for contact (10 digits)',
    example: '9876543210',
  })
  @Matches(/^\d{10}$/, {
    message: 'WhatsApp number must be exactly 10 digits',
  })
  whatsappNumber: string;

  @ApiProperty({
    description: 'URL of the book image',
    example: 'https://example.com/book-cover.jpg',
  })
  @IsUrl()
  imageUrl: string;
}
