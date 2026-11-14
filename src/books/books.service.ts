import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from './entities/book.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { User } from '../users/entities/user.entity';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book)
    private readonly booksRepository: Repository<Book>,
  ) {}

  /**
   * Create a new book (Super Admin and Admin only)
   */
  async create(createBookDto: CreateBookDto, user: User): Promise<Book> {
    if (user.role !== Role.SUPER_ADMIN && user.role !== Role.ADMIN) {
      throw new ForbiddenException(
        'Only Super Admin and Admin can create books',
      );
    }

    if (!createBookDto.imageUrl) {
      throw new BadRequestException('Image URL is required');
    }

    // Set default WhatsApp number if not provided
    const whatsappNumber = createBookDto.whatsappNumber || '01821738855';

    const book = this.booksRepository.create({
      ...createBookDto,
      whatsappNumber,
      createdBy: user.id,
    });

    return this.booksRepository.save(book);
  }

  /**
   * Get all books (public)
   */
  async findAll(
    skip: number = 0,
    take: number = 10,
    isActive?: boolean,
  ): Promise<{ data: Book[]; total: number }> {
    const query = this.booksRepository.createQueryBuilder('book');

    if (isActive !== undefined) {
      query.where('book.isActive = :isActive', { isActive });
    }

    const [data, total] = await query
      .skip(skip)
      .take(take)
      .orderBy('book.createdAt', 'DESC')
      .getManyAndCount();

    return { data, total };
  }

  /**
   * Get single book by ID
   */
  async findOne(id: string): Promise<Book> {
    const book = await this.booksRepository.findOne({
      where: { id },
      relations: ['creator'],
    });

    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    return book;
  }

  /**
   * Get books created by a specific user
   */
  async findByCreator(creatorId: string): Promise<Book[]> {
    return this.booksRepository.find({
      where: { createdBy: creatorId },
      order: { createdAt: 'DESC' },
    });
  }

  /**
   * Update book (Super Admin, Admin, or creator)
   */
  async update(
    id: string,
    updateBookDto: UpdateBookDto,
    user: User,
  ): Promise<Book> {
    const book = await this.findOne(id);

    // Check permissions: Super Admin, Admin, or creator
    if (
      user.role !== Role.SUPER_ADMIN &&
      user.role !== Role.ADMIN &&
      book.createdBy !== user.id
    ) {
      throw new ForbiddenException(
        'You do not have permission to update this book',
      );
    }

    Object.assign(book, updateBookDto);
    return this.booksRepository.save(book);
  }

  /**
   * Delete book (Super Admin, Admin, or creator)
   */
  async remove(id: string, user: User): Promise<{ message: string }> {
    const book = await this.findOne(id);

    // Check permissions: Super Admin, Admin, or creator
    if (
      user.role !== Role.SUPER_ADMIN &&
      user.role !== Role.ADMIN &&
      book.createdBy !== user.id
    ) {
      throw new ForbiddenException(
        'You do not have permission to delete this book',
      );
    }

    await this.booksRepository.remove(book);
    return { message: 'Book deleted successfully' };
  }

  /**
   * Soft delete - mark as inactive
   */
  async deactivate(id: string, user: User): Promise<Book> {
    const book = await this.findOne(id);

    // Check permissions: Super Admin, Admin, or creator
    if (
      user.role !== Role.SUPER_ADMIN &&
      user.role !== Role.ADMIN &&
      book.createdBy !== user.id
    ) {
      throw new ForbiddenException(
        'You do not have permission to deactivate this book',
      );
    }

    book.isActive = false;
    return this.booksRepository.save(book);
  }

  /**
   * Activate book
   */
  async activate(id: string, user: User): Promise<Book> {
    const book = await this.findOne(id);

    // Check permissions: Super Admin or Admin
    if (user.role !== Role.SUPER_ADMIN && user.role !== Role.ADMIN) {
      throw new ForbiddenException(
        'Only Super Admin and Admin can activate books',
      );
    }

    book.isActive = true;
    return this.booksRepository.save(book);
  }

  /**
   * Search books by name or author
   */
  async search(query: string): Promise<Book[]> {
    return this.booksRepository
      .createQueryBuilder('book')
      .where('book.bookName LIKE :query OR book.authorName LIKE :query', {
        query: `%${query}%`,
      })
      .andWhere('book.isActive = :isActive', { isActive: true })
      .orderBy('book.createdAt', 'DESC')
      .getMany();
  }
}
