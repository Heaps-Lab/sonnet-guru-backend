/**
 * Permission Guard
 * Checks if user has required permissions
 * Works in conjunction with @Permission decorator and JWT Auth Guard
 */

import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSION_KEY } from '../decorators/permission.decorator';
import { Role } from '../enums/role.enum';
import {
  roleHasPermission,
  canUserPerformAction,
} from '../constants/role-permissions.mapping';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Get required permissions from decorator
    const requiredPermissions = this.reflector.getAllAndOverride<string[]>(
      PERMISSION_KEY,
      [context.getHandler(), context.getClass()],
    );

    // If no permissions specified, allow access
    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // User must be authenticated
    if (!user) {
      throw new ForbiddenException('User not authenticated');
    }

    // Super Admin bypasses all permission checks
    if (user.role === Role.SUPER_ADMIN) {
      return true;
    }

    // Check if user has ANY of the required permissions (OR logic)
    const hasPermission = requiredPermissions.some((permission) =>
      this.checkPermission(user, permission),
    );

    if (!hasPermission) {
      throw new ForbiddenException(
        `User lacks required permissions. Required: ${requiredPermissions.join(', ')}`,
      );
    }

    return true;
  }

  /**
   * Check if user has specific permission
   * Considers both role-based and user-specific permissions
   */
  private checkPermission(user: any, permissionSlug: string): boolean {
    // Super Admin has all permissions
    if (user.role === Role.SUPER_ADMIN) {
      return true;
    }

    // Check role-based permissions first
    if (roleHasPermission(user.role, permissionSlug)) {
      return true;
    }

    // For Admins, also check user-specific assigned permissions
    if (user.role === Role.ADMIN && user.permissions) {
      const userPermissions = user.permissions;

      // Check if permission is in user's assigned permissions
      if (Array.isArray(userPermissions)) {
        return userPermissions.some(
          (p: any) =>
            p.slug === permissionSlug || p === permissionSlug,
        );
      }

      if (typeof userPermissions === 'object') {
        return userPermissions[permissionSlug] === true;
      }
    }

    // For Teachers, check optional permission overrides
    if (user.role === Role.TEACHER && user.permissions) {
      const userPermissions = user.permissions;

      if (Array.isArray(userPermissions)) {
        return userPermissions.some(
          (p: any) =>
            p.slug === permissionSlug || p === permissionSlug,
        );
      }

      if (typeof userPermissions === 'object') {
        return userPermissions[permissionSlug] === true;
      }
    }

    return false;
  }
}
