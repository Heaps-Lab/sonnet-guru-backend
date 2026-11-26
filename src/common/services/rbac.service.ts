/**
 * RBAC Service
 * Centralized service for RBAC operations
 * Handles permission checks, assignments, and validations
 */

import { Injectable, BadRequestException, ForbiddenException } from '@nestjs/common';
import { Role } from '../enums/role.enum';
import {
  roleHasPermission,
  getPermissionsForRole,
  OPTIONAL_TEACHER_OVERRIDES,
} from '../constants/role-permissions.mapping';
import {
  ALL_PERMISSIONS,
  PermissionCategory,
  IPermission,
  getPermissionBySlug,
} from '../constants/permissions.constant';

@Injectable()
export class RBACService {
  /**
   * Check if user has permission
   * Super Admin always returns true
   */
  hasPermission(user: any, permissionSlug: string): boolean {
    if (!user) {
      return false;
    }

    // Super Admin has all permissions
    if (user.role === Role.SUPER_ADMIN) {
      return true;
    }

    // Check role-based permissions
    if (roleHasPermission(user.role, permissionSlug)) {
      return true;
    }

    // Check user-specific permissions (for Admins and Teachers)
    if (user.permissions) {
      return this.userHasUserSpecificPermission(user, permissionSlug);
    }

    return false;
  }

  /**
   * Check if user has ANY of the provided permissions (OR logic)
   */
  hasAnyPermission(user: any, permissionSlugs: string[]): boolean {
    return permissionSlugs.some((slug) => this.hasPermission(user, slug));
  }

  /**
   * Check if user has ALL of the provided permissions (AND logic)
   */
  hasAllPermissions(user: any, permissionSlugs: string[]): boolean {
    return permissionSlugs.every((slug) => this.hasPermission(user, slug));
  }

  /**
   * Get all permissions for a user
   */
  getUserPermissions(user: any): string[] {
    if (user.role === Role.SUPER_ADMIN) {
      return ALL_PERMISSIONS.map((p) => p.slug);
    }

    // Get role-based permissions
    const rolePermissions = getPermissionsForRole(user.role);

    // Add user-specific permissions if any
    if (user.permissions && Array.isArray(user.permissions)) {
      const userSpecificPermissions = user.permissions.map((p: any) =>
        typeof p === 'string' ? p : p.slug,
      );
      return [...new Set([...rolePermissions, ...userSpecificPermissions])];
    }

    return rolePermissions;
  }

  /**
   * Check if user can be managed by current user
   * Prevents privilege escalation
   */
  canManageUser(currentUser: any, targetUser: any): boolean {
    // Super Admin can manage anyone except other Super Admins
    if (currentUser.role === Role.SUPER_ADMIN) {
      return targetUser.role !== Role.SUPER_ADMIN;
    }

    // Admin can manage Teachers and Students (not other Admins)
    if (currentUser.role === Role.ADMIN) {
      return (
        targetUser.role === Role.TEACHER || targetUser.role === Role.STUDENT
      );
    }

    // Other roles cannot manage users
    return false;
  }

  /**
   * Validate permission assignment
   * Ensures only Super Admin can assign high-level permissions
   */
  validatePermissionAssignment(
    assigningUser: any,
    targetUser: any,
    permissionsToAssign: string[],
  ): void {
    // Only Super Admin can assign permissions
    if (assigningUser.role !== Role.SUPER_ADMIN) {
      throw new ForbiddenException(
        'Only Super Admin can assign permissions to users',
      );
    }

    // Cannot assign permissions to Super Admin
    if (targetUser.role === Role.SUPER_ADMIN) {
      throw new ForbiddenException(
        'Cannot modify Super Admin permissions',
      );
    }

    // Validate that all permissions exist
    for (const permSlug of permissionsToAssign) {
      const permission = ALL_PERMISSIONS.find(
        (p) => p.slug === permSlug,
      );
      if (!permission) {
        throw new BadRequestException(
          `Invalid permission slug: ${permSlug}`,
        );
      }
    }
  }

  /**
   * Get permission definition by slug
   */
  getPermissionDefinition(slug: string): IPermission | undefined {
    return getPermissionBySlug(slug);
  }

  /**
   * Get all permission definitions
   */
  getAllPermissionDefinitions(): IPermission[] {
    return ALL_PERMISSIONS;
  }

  /**
   * Get permissions by category
   */
  getPermissionsByCategory(category: PermissionCategory): IPermission[] {
    return ALL_PERMISSIONS.filter((p) => p.category === category);
  }

  /**
   * Get available permissions for a role
   */
  getAvailablePermissionsForRole(role: Role): IPermission[] {
    if (role === Role.SUPER_ADMIN) {
      return ALL_PERMISSIONS;
    }

    const rolePermissions = getPermissionsForRole(role);
    return ALL_PERMISSIONS.filter((p) =>
      rolePermissions.includes(p.slug),
    );
  }

  /**
   * Get optional teacher permission overrides
   */
  getTeacherPermissionOverrides(): Record<string, string> {
    return OPTIONAL_TEACHER_OVERRIDES;
  }

  /**
   * Check if permission is an optional override for teachers
   */
  isTeacherOverridePermission(permissionSlug: string): boolean {
    const overrides = Object.values(OPTIONAL_TEACHER_OVERRIDES);
    return overrides.includes(permissionSlug);
  }

  /**
   * Check if user is resource owner (for IDOR prevention)
   */
  isResourceOwner(user: any, resourceOwnerId: string): boolean {
    return user.id === resourceOwnerId;
  }

  /**
   * Verify user can access resource based on ownership and permissions
   */
  canAccessResource(
    user: any,
    resourceOwnerId: string,
    requiredPermission: string,
  ): boolean {
    // Super Admin can always access
    if (user.role === Role.SUPER_ADMIN) {
      return true;
    }

    // User can access if they are the owner
    if (this.isResourceOwner(user, resourceOwnerId)) {
      return true;
    }

    // User can access if they have the required permission
    return this.hasPermission(user, requiredPermission);
  }

  /**
   * Check user-specific permission assignment
   */
  private userHasUserSpecificPermission(user: any, permissionSlug: string): boolean {
    if (!user.permissions) {
      return false;
    }

    if (Array.isArray(user.permissions)) {
      return user.permissions.some(
        (p: any) => (typeof p === 'string' ? p : p.slug) === permissionSlug,
      );
    }

    if (typeof user.permissions === 'object') {
      return user.permissions[permissionSlug] === true;
    }

    return false;
  }
}
