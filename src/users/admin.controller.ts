import {
  Controller,
  Post,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateAdminDto } from './dto/create-admin.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionGuard } from '../common/guards/permission.guard';
import { Permission } from '../common/decorators/permission.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User } from './entities/user.entity';
import { ApiResponse as ApiResponseDto } from '../common/dto/response.dto';

@ApiTags('Admin Management')
@Controller('admin')
export class AdminController {
  constructor(private readonly usersService: UsersService) {}

  @Post('create-admin')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @Permission('user_management.create')
  @HttpCode(HttpStatus.CREATED)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Create a new admin user',
    description: 'Super Admin only - Create a new admin or super admin account',
  })
  @ApiResponse({
    status: 201,
    description: 'Admin created successfully',
    schema: {
      example: {
        success: true,
        statusCode: 201,
        message: 'Admin created successfully',
        data: {
          id: '550e8400-e29b-41d4-a716-446655440000',
          name: 'John Doe',
          email: 'admin@example.com',
          role: 'Admin',
          isActive: true,
          isFirstLogin: true,
          createdAt: '2024-07-16T10:30:00.000Z',
        },
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Email already exists or validation failed',
    schema: {
      example: {
        success: false,
        statusCode: 400,
        error: 'Bad Request',
        message: 'User with this email already exists',
      },
    },
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Only Super Admin can create admins',
    schema: {
      example: {
        success: false,
        statusCode: 403,
        error: 'Forbidden',
        message: 'Only Super Admin can create admin accounts',
      },
    },
  })
  async createAdmin(
    @Body() createAdminDto: CreateAdminDto,
    @CurrentUser() user: User,
  ) {
    try {
      const newAdmin = await this.usersService.createAdmin({
        name: createAdminDto.name,
        email: createAdminDto.email,
        password: createAdminDto.password,
        role: createAdminDto.role,
      });

      const { password, ...adminData } = newAdmin;

      return ApiResponseDto.success(
        adminData,
        'Admin created successfully',
        HttpStatus.CREATED,
      );
    } catch (error) {
      throw new Error(error.message);
    }
  }
}
