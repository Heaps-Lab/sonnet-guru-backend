import {
  Controller,
  Get,
  UseGuards,
  Patch,
  Delete,
  Param,
  ParseUUIDPipe,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { Roles } from '../common/decorators/roles.decorator';
import { Permission } from '../common/decorators/permission.decorator';
import { Role } from '../common/enums/role.enum';
import { RolesGuard } from '../common/guards/roles.guard';
import { PermissionGuard } from '../common/guards/permission.guard';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User } from './entities/user.entity';

@ApiTags('Users')
@ApiBearerAuth('JWT-auth')
@Controller('users')
@UseGuards(JwtAuthGuard, PermissionGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @Permission('user_management.view')
  @ApiOperation({
    summary: 'Get all users',
    description:
      'Retrieve a list of all users. Only accessible by Super Admin and Admin.',
  })
  @ApiResponse({
    status: 200,
    description: 'List of users retrieved successfully',
    schema: {
      example: {
        success: true,
        statusCode: 200,
        message: 'Success',
        data: [
          {
            id: '550e8400-e29b-41d4-a716-446655440000',
            name: 'John Doe',
            email: 'john.doe@example.com',
            role: 'Student',
            isActive: true,
            createdAt: '2024-07-16T10:30:00.000Z',
          },
        ],
      },
    },
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
    schema: {
      example: {
        success: false,
        statusCode: 403,
        error: 'Forbidden',
        message: 'Insufficient permissions',
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Missing or invalid JWT token',
  })
  async findAll() {
    return this.usersService.findAll();
  }

  /**
   * Get all admins (SUPER_ADMIN only)
   */
  @Get('admins/list')
  @Permission('user_management.view')
  @ApiOperation({
    summary: 'Get all admins',
    description: 'Retrieve list of all admins. Only accessible by Super Admin.',
  })
  @ApiResponse({
    status: 200,
    description: 'List of admins retrieved successfully',
    schema: {
      example: [
        {
          id: '550e8400-e29b-41d4-a716-446655440000',
          name: 'Admin User',
          email: 'admin@example.com',
          phoneNumber: '1234567890',
          role: 'Admin',
          isActive: true,
          createdAt: '2024-07-16T10:30:00.000Z',
          updatedAt: '2024-07-16T10:30:00.000Z',
        },
      ],
    },
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Only Super Admin can access',
  })
  async findAllAdmins() {
    return this.usersService.findAllAdmins();
  }

  /**
   * Get all teachers (SUPER_ADMIN only)
   */
  @Get('teachers/list')
  @Permission('user_management.view')
  @ApiOperation({
    summary: 'Get all teachers',
    description:
      'Retrieve list of all teachers. Only accessible by Super Admin.',
  })
  @ApiResponse({
    status: 200,
    description: 'List of teachers retrieved successfully',
    schema: {
      example: [
        {
          id: '550e8400-e29b-41d4-a716-446655440000',
          name: 'Teacher User',
          email: 'teacher@example.com',
          phoneNumber: '9876543210',
          role: 'Teacher',
          isActive: true,
          createdAt: '2024-07-16T10:30:00.000Z',
          updatedAt: '2024-07-16T10:30:00.000Z',
        },
      ],
    },
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Only Super Admin can access',
  })
  async findAllTeachers() {
    return this.usersService.findAllTeachers();
  }

  /**
   * Deactivate admin or teacher (SUPER_ADMIN only) - STRICT
   */
  @Patch(':id/deactivate')
  @Permission('user_management.deactivate')
  @ApiParam({
    name: 'id',
    description: 'User ID (UUID)',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiOperation({
    summary: 'Deactivate admin or teacher',
    description:
      'Deactivate an admin or teacher account. Only Super Admin can perform this action. Cannot deactivate another Super Admin.',
  })
  @ApiResponse({
    status: 200,
    description: 'User deactivated successfully',
    schema: {
      example: {
        id: '550e8400-e29b-41d4-a716-446655440000',
        name: 'Admin User',
        email: 'admin@example.com',
        role: 'Admin',
        isActive: false,
        createdAt: '2024-07-16T10:30:00.000Z',
        updatedAt: '2024-11-13T12:00:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Cannot deactivate Super Admin',
  })
  @ApiResponse({
    status: 404,
    description: 'User not found',
  })
  async deactivateUser(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
  ) {
    try {
      const result = await this.usersService.deactivateUser(id, user.role);
      return result;
    } catch (error) {
      if (error.message === 'User not found') {
        throw new HttpException('User not found', HttpStatus.NOT_FOUND);
      }
      if (error.message === 'Cannot deactivate Super Admin users') {
        throw new HttpException(
          'Cannot deactivate Super Admin users',
          HttpStatus.FORBIDDEN,
        );
      }
      throw new HttpException(error.message, HttpStatus.FORBIDDEN);
    }
  }

  /**
   * Activate admin or teacher (SUPER_ADMIN only)
   */
  @Patch(':id/activate')
  @Permission('user_management.activate')
  @ApiParam({
    name: 'id',
    description: 'User ID (UUID)',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiOperation({
    summary: 'Activate admin or teacher',
    description:
      'Activate a deactivated admin or teacher account. Only Super Admin can perform this action.',
  })
  @ApiResponse({
    status: 200,
    description: 'User activated successfully',
    schema: {
      example: {
        id: '550e8400-e29b-41d4-a716-446655440000',
        name: 'Admin User',
        email: 'admin@example.com',
        role: 'Admin',
        isActive: true,
        createdAt: '2024-07-16T10:30:00.000Z',
        updatedAt: '2024-11-13T12:00:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Only Super Admin can activate users',
  })
  @ApiResponse({
    status: 404,
    description: 'User not found',
  })
  async activateUser(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
  ) {
    try {
      const result = await this.usersService.activateUser(id, user.role);
      return result;
    } catch (error) {
      if (error.message === 'User not found') {
        throw new HttpException('User not found', HttpStatus.NOT_FOUND);
      }
      throw new HttpException(error.message, HttpStatus.FORBIDDEN);
    }
  }

  /**
   * Delete/Remove admin or teacher (SUPER_ADMIN only) - STRICT
   */
  @Delete(':id')
  @Permission('user_management.delete')
  @ApiParam({
    name: 'id',
    description: 'User ID (UUID)',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiOperation({
    summary: 'Delete admin or teacher',
    description:
      'Permanently delete an admin or teacher account from the system. Only Super Admin can perform this action. Cannot delete another Super Admin. This action is permanent.',
  })
  @ApiResponse({
    status: 200,
    description: 'User deleted successfully',
    schema: {
      example: {
        message: 'User deleted successfully',
        deletedUser: {
          id: '550e8400-e29b-41d4-a716-446655440000',
          name: 'Admin User',
          email: 'admin@example.com',
          role: 'Admin',
        },
      },
    },
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Cannot delete Super Admin',
  })
  @ApiResponse({
    status: 404,
    description: 'User not found',
  })
  async removeUser(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
  ) {
    try {
      const deletedUser = await this.usersService.removeUser(id, user.role);
      return {
        message: 'User deleted successfully',
        deletedUser: {
          id: deletedUser.id,
          name: deletedUser.name,
          email: deletedUser.email,
          role: deletedUser.role,
        },
      };
    } catch (error) {
      if (error.message === 'User not found') {
        throw new HttpException('User not found', HttpStatus.NOT_FOUND);
      }
      if (error.message === 'Cannot delete Super Admin users') {
        throw new HttpException(
          'Cannot delete Super Admin users',
          HttpStatus.FORBIDDEN,
        );
      }
      throw new HttpException(error.message, HttpStatus.FORBIDDEN);
    }
  }
}
