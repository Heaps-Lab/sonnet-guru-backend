import { IsEmail, IsNotEmpty, IsString, MinLength, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../../common/enums/role.enum';

export class CreateAdminDto {
  @ApiProperty({
    description: 'Admin full name',
    example: 'John Doe',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  name: string;

  @ApiProperty({
    description: 'Admin email address',
    example: 'admin@example.com',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    description: 'Temporary password (min 8 characters)',
    example: 'TempPassword123!',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  password: string;

  @ApiProperty({
    description: 'Admin role (Admin or Super Admin)',
    example: 'Admin',
    enum: [Role.ADMIN, Role.SUPER_ADMIN],
  })
  @IsEnum([Role.ADMIN, Role.SUPER_ADMIN])
  @IsNotEmpty()
  role: Role;
}
