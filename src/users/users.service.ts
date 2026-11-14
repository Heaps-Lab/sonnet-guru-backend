import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { Role } from '../common/enums/role.enum';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async create(userData: Partial<User>): Promise<User> {
    const hashedPassword = await bcrypt.hash(userData.password || '', 10);
    const user = this.userRepository.create({
      ...userData,
      password: hashedPassword,
    });
    return this.userRepository.save(user);
  }

  /**
   * Used only for login credential verification. Explicitly re-selects the
   * password hash since the column is `select: false` by default on the
   * entity to prevent it leaking through any other query/relation join.
   */
  async findByEmailWithPassword(email: string): Promise<User | null> {
    return this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', { email })
      .getOne();
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { email } });
  }

  async findById(id: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { id } });
  }

  async validatePassword(
    plainPassword: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword);
  }

  async updateSessions(userId: string, sessions: any[]): Promise<User | null> {
    await this.userRepository.update(userId, { activeSessions: sessions });
    return this.findById(userId);
  }

  async findAll(): Promise<User[]> {
    return this.userRepository.find({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });
  }

  /**
   * Get all admins (SUPER_ADMIN role only)
   */
  async findAllAdmins(): Promise<User[]> {
    return this.userRepository.find({
      where: { role: Role.ADMIN },
      select: {
        id: true,
        name: true,
        email: true,
        phoneNumber: true,
        role: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
      order: { createdAt: 'DESC' },
    });
  }

  /**
   * Get all teachers (SUPER_ADMIN role only)
   */
  async findAllTeachers(): Promise<User[]> {
    return this.userRepository.find({
      where: { role: Role.TEACHER },
      select: {
        id: true,
        name: true,
        email: true,
        phoneNumber: true,
        role: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
      order: { createdAt: 'DESC' },
    });
  }

  /**
   * Deactivate user (SUPER_ADMIN only) - Strict
   * Cannot deactivate another SUPER_ADMIN
   */
  async deactivateUser(userId: string, requestedByRole: Role): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id: userId } });

    if (!user) {
      throw new Error('User not found');
    }

    // Prevent deactivating SUPER_ADMIN
    if (user.role === Role.SUPER_ADMIN) {
      throw new Error('Cannot deactivate Super Admin users');
    }

    // Only SUPER_ADMIN can deactivate
    if (requestedByRole !== Role.SUPER_ADMIN) {
      throw new Error('Only Super Admin can deactivate admins or teachers');
    }

    user.isActive = false;
    return this.userRepository.save(user);
  }

  /**
   * Remove/Delete user (SUPER_ADMIN only) - Strict
   * Cannot delete another SUPER_ADMIN
   */
  async removeUser(userId: string, requestedByRole: Role): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id: userId } });

    if (!user) {
      throw new Error('User not found');
    }

    // Prevent deleting SUPER_ADMIN
    if (user.role === Role.SUPER_ADMIN) {
      throw new Error('Cannot delete Super Admin users');
    }

    // Only SUPER_ADMIN can delete
    if (requestedByRole !== Role.SUPER_ADMIN) {
      throw new Error('Only Super Admin can delete admins or teachers');
    }

    return this.userRepository.remove(user);
  }

  /**
   * Activate user (SUPER_ADMIN only)
   */
  async activateUser(userId: string, requestedByRole: Role): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id: userId } });

    if (!user) {
      throw new Error('User not found');
    }

    if (requestedByRole !== Role.SUPER_ADMIN) {
      throw new Error('Only Super Admin can activate users');
    }

    user.isActive = true;
    return this.userRepository.save(user);
  }

  async updateVerificationToken(
    userId: string,
    token: string,
    expiry: Date,
  ): Promise<void> {
    await this.userRepository.update(userId, {
      emailVerificationToken: token,
      emailVerificationTokenExpiry: expiry,
    });
  }

  async findByVerificationToken(token: string) {
    return await this.userRepository.findOne({
      where: { emailVerificationToken: token },
    });
  }

  async verifyEmail(userId: string): Promise<void> {
    await this.userRepository.update(userId, {
      isEmailVerified: true,
      emailVerificationToken: null,
      emailVerificationTokenExpiry: null,
    });
  }

  async updatePassword(userId: string, newPassword: string): Promise<void> {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await this.userRepository.update(userId, {
      password: hashedPassword,
    });
  }

  async createAdmin(adminData: {
    name: string;
    email: string;
    password: string;
    role: Role;
  }): Promise<User> {
    // Check if user already exists
    const existingUser = await this.userRepository.findOne({
      where: { email: adminData.email },
    });

    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(adminData.password, 10);
    const user = this.userRepository.create({
      name: adminData.name,
      email: adminData.email,
      password: hashedPassword,
      role: adminData.role as Role,
      isActive: true,
      isEmailVerified: true,
      isFirstLogin: true, // Flag for password change on first login
    });

    return this.userRepository.save(user);
  }

  async markFirstLoginComplete(userId: string): Promise<void> {
    await this.userRepository.update(userId, {
      isFirstLogin: false,
    });
  }
}
