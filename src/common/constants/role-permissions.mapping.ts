/**
 * RBAC Role-Permission Mapping
 * Maps each role to its permissions using the permissions array
 * Array approach: Define permissions per role, then map to Role enum
 */

import { Role } from '../enums/role.enum';

/**
 * Super Admin Permissions - Full system access (implicit all permissions)
 * Super Admin bypasses all permission checks
 */
export const SUPER_ADMIN_PERMISSIONS = [
  // This is a placeholder - Super Admin gets all permissions automatically
  '*:manage', // Wildcard indicating all permissions
];

/**
 * Admin Permissions - Granular, assigned by Super Admin
 * Default Admin permissions (can be overridden per admin user)
 */
export const DEFAULT_ADMIN_PERMISSIONS = [
  // Dashboard
  'dashboard.view',

  // Course Management (Full)
  'course_management.view',
  'course_management.create',
  'course_management.edit',
  'course_management.delete',
  'course_management.approve',
  'course_management.publish',

  // Teacher Management (Full)
  'teacher_management.view',
  'teacher_management.create',
  'teacher_management.edit',
  'teacher_management.deactivate',

  // Student Management (Full)
  'student_management.view',
  'student_management.create',
  'student_management.edit',
  'student_management.deactivate',

  // Enrollment (Full)
  'enrollment.view',
  'enrollment.create',
  'enrollment.edit',
  'enrollment.delete',

  // Payment (Full)
  'payment.view',
  'payment.verify',
  'payment.refund',

  // Order (Full)
  'order.view',
  'order.manage',

  // Coupon (Full)
  'coupon.view',
  'coupon.create',
  'coupon.edit',
  'coupon.delete',

  // Exam (Full)
  'exam.view',
  'exam.create',
  'exam.edit',
  'exam.manage_results',

  // Question Bank (Full)
  'question_bank.view',
  'question_bank.create',
  'question_bank.edit',
  'question_bank.delete',

  // Certificate (Full)
  'certificate.view',
  'certificate.manage',

  // Blog (Full)
  'blog.view',
  'blog.create',
  'blog.edit',
  'blog.delete',
  'blog.publish',

  // Support (Full)
  'support.view',
  'support.manage',

  // Reports (Full)
  'reports.view',

  // Website Content (Full)
  'website_content.view',
  'website_content.edit',

  // Settings (Limited - cannot touch critical Super Admin locks)
  'settings.view',
  'settings.edit',

  // Books (Full)
  'books.view',
  'books.create',
  'books.edit',
  'books.delete',

  // User Management (Full)
  'user_management.view',
  'user_management.create',
  'user_management.edit',
  'user_management.deactivate',
  'user_management.activate',
];

/**
 * Teacher Permissions - Course creation and management (scoped to own courses)
 * Teachers can create courses, but cannot publish without override
 */
export const DEFAULT_TEACHER_PERMISSIONS = [
  // Dashboard
  'dashboard.view',

  // Course Management (Limited - create only, no delete/publish)
  'course_management.view',
  'course_management.create',
  'course_management.edit',

  // Question Bank (Full for their courses)
  'question_bank.view',
  'question_bank.create',
  'question_bank.edit',
  'question_bank.delete',

  // Exam (Full for their courses)
  'exam.view',
  'exam.create',
  'exam.edit',
  'exam.manage_results',

  // Student Management (Read-only for their enrolled students)
  'student_management.view',

  // Reports (Limited - only their course reports)
  'reports.view',

  // Support (Read-only)
  'support.view',
];

/**
 * Optional Teacher Permission Overrides
 * Super Admin can enable these per-teacher
 * These are toggleable flags
 */
export const OPTIONAL_TEACHER_OVERRIDES = {
  CAN_PUBLISH_COURSE: 'course_management.publish',
  CAN_DELETE_COURSE: 'course_management.delete',
  CAN_VIEW_EARNINGS: 'payment.view',
};

/**
 * Student Permissions - Read-only learner portal (scoped to own resources)
 * Students can only view their own courses, progress, and enrollments
 */
export const STUDENT_PERMISSIONS = [
  // Dashboard (Learner)
  'dashboard.view',

  // Courses (Read-only - view own enrollments)
  'course_management.view',

  // Reports (Read-only - own progress)
  'reports.view',

  // Support (Read-only - create and reply to tickets)
  'support.view',
];

/**
 * Support Agent Permissions (Optional Role)
 * Limited access for customer support
 */
export const SUPPORT_AGENT_PERMISSIONS = [
  // Dashboard
  'dashboard.view',

  // Support (Full)
  'support.view',
  'support.manage',

  // Student Management (Read-only)
  'student_management.view',

  // Order (Read-only)
  'order.view',

  // Enrollment (Read-only)
  'enrollment.view',

  // Reports (Read-only)
  'reports.view',
];

/**
 * Role-Permission Mapping Object
 * Maps each role to its default permissions
 */
export const ROLE_PERMISSION_MAP: Record<Role, string[]> = {
  [Role.SUPER_ADMIN]: SUPER_ADMIN_PERMISSIONS,
  [Role.ADMIN]: DEFAULT_ADMIN_PERMISSIONS,
  [Role.TEACHER]: DEFAULT_TEACHER_PERMISSIONS,
  [Role.STUDENT]: STUDENT_PERMISSIONS,
};

/**
 * Get permissions for a specific role
 * @param role - The user role
 * @returns Array of permission slugs
 */
export function getPermissionsForRole(role: Role): string[] {
  return ROLE_PERMISSION_MAP[role] || [];
}

/**
 * Check if role has permission
 * @param role - The user role
 * @param permissionSlug - The permission slug to check
 * @returns true if role has permission, false otherwise
 */
export function roleHasPermission(role: Role, permissionSlug: string): boolean {
  if (role === Role.SUPER_ADMIN) {
    return true; // Super Admin has all permissions
  }

  const permissions = getPermissionsForRole(role);
  return permissions.includes(permissionSlug);
}

/**
 * Get all permission slugs by role
 * Includes wildcard permissions
 */
export function getRolePermissionSlugs(role: Role): string[] {
  return getPermissionsForRole(role);
}

/**
 * Check if role can perform action
 * Helper method for common checks
 */
export function canUserPerformAction(
  role: Role,
  action: string,
): boolean {
  if (role === Role.SUPER_ADMIN) {
    return true;
  }

  const permissions = getPermissionsForRole(role);
  return permissions.some(
    (perm) => perm === action || perm === '*:manage',
  );
}
