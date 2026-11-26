import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseUUIDPipe,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionGuard } from '../common/guards/permission.guard';
import { Permission } from '../common/decorators/permission.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';

@ApiTags('Books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  /**
   * Create a new book (Super Admin and Admin only)
   */
  @Post()
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @Permission('books.create')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Create a new book',
    description: 'Only Super Admin and Admin can create books',
  })
  @ApiResponse({
    status: 201,
    description: 'Book created successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - missing required fields',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  create(@Body() createBookDto: CreateBookDto, @CurrentUser() user: User) {
    return this.booksService.create(createBookDto, user);
  }

  /**
   * Get all books with pagination
   */
  @Get()
  @ApiOperation({
    summary: 'Get all books (PUBLIC)',
    description: 'Retrieve all books with optional pagination and filter',
  })
  @ApiQuery({
    name: 'skip',
    required: false,
    type: Number,
    description: 'Number of records to skip (default: 0)',
    example: 0,
  })
  @ApiQuery({
    name: 'take',
    required: false,
    type: Number,
    description: 'Number of records to retrieve (default: 10)',
    example: 10,
  })
  @ApiQuery({
    name: 'isActive',
    required: false,
    type: Boolean,
    description: 'Filter by active status',
    example: true,
  })
  @ApiResponse({
    status: 200,
    description: 'Books retrieved successfully',
  })
  findAll(
    @Query('skip', new ParseIntPipe({ optional: true })) skip: number = 0,
    @Query('take', new ParseIntPipe({ optional: true })) take: number = 10,
    @Query('isActive') isActive?: boolean,
  ) {
    return this.booksService.findAll(skip, take, isActive);
  }

  /**
   * Search books by name or author
   */
  @Get('search/:query')
  @ApiParam({
    name: 'query',
    description: 'Search term for book name or author name',
    example: 'Harry Potter',
  })
  @ApiOperation({
    summary: 'Search books (PUBLIC)',
    description: 'Search books by name or author',
  })
  @ApiResponse({
    status: 200,
    description: 'Search results retrieved successfully',
  })
  search(@Param('query') query: string) {
    return this.booksService.search(query);
  }

  /**
   * Get single book by ID
   */
  @Get(':id')
  @ApiParam({
    name: 'id',
    description: 'Book ID (UUID)',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiOperation({
    summary: 'Get book by ID (PUBLIC)',
    description: 'Retrieve a specific book by its ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Book retrieved successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Book not found',
  })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.booksService.findOne(id);
  }

  /**
   * Update book (Super Admin, Admin, or creator)
   */
  @Patch(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @Permission('books.edit')
  @ApiBearerAuth()
  @ApiParam({
    name: 'id',
    description: 'Book ID (UUID)',
  })
  @ApiOperation({
    summary: 'Update book',
    description:
      'Update a book. Only Super Admin, Admin, or creator can update.',
  })
  @ApiResponse({
    status: 200,
    description: 'Book updated successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @ApiResponse({
    status: 404,
    description: 'Book not found',
  })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateBookDto: UpdateBookDto,
    @CurrentUser() user: User,
  ) {
    return this.booksService.update(id, updateBookDto, user);
  }

  /**
   * Deactivate book (soft delete)
   */
  @Patch(':id/deactivate')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @Permission('books.delete')
  @ApiBearerAuth()
  @ApiParam({
    name: 'id',
    description: 'Book ID (UUID)',
  })
  @ApiOperation({
    summary: 'Deactivate book',
    description: 'Soft delete a book by marking it as inactive',
  })
  @ApiResponse({
    status: 200,
    description: 'Book deactivated successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @ApiResponse({
    status: 404,
    description: 'Book not found',
  })
  deactivate(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
  ) {
    return this.booksService.deactivate(id, user);
  }

  /**
   * Activate book
   */
  @Patch(':id/activate')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @Permission('books.create')
  @ApiBearerAuth()
  @ApiParam({
    name: 'id',
    description: 'Book ID (UUID)',
  })
  @ApiOperation({
    summary: 'Activate book',
    description:
      'Reactivate a deactivated book. Only Super Admin and Admin can activate.',
  })
  @ApiResponse({
    status: 200,
    description: 'Book activated successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @ApiResponse({
    status: 404,
    description: 'Book not found',
  })
  activate(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: User) {
    return this.booksService.activate(id, user);
  }

  /**
   * Delete book (hard delete)
   */
  @Delete(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @Permission('books.delete')
  @ApiBearerAuth()
  @ApiParam({
    name: 'id',
    description: 'Book ID (UUID)',
  })
  @ApiOperation({
    summary: 'Delete book',
    description:
      'Permanently delete a book. Only Super Admin, Admin, or creator can delete.',
  })
  @ApiResponse({
    status: 200,
    description: 'Book deleted successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @ApiResponse({
    status: 404,
    description: 'Book not found',
  })
  remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: User) {
    return this.booksService.remove(id, user);
  }
}
