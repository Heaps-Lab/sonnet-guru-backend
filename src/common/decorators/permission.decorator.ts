/**
 * Permission Decorator
 * Used to specify required permissions on route handlers
 * Syntax: @Permission('course_management.view', 'course_management.create')
 */

import { SetMetadata } from '@nestjs/common';

export const PERMISSION_KEY = 'permissions';

/**
 * Decorator to specify required permissions for a route
 * Supports multiple permissions (OR logic - user needs ANY one of them)
 * 
 * @param permissions - Permission slugs required for this endpoint
 * @example
 * @Permission('dashboard.view')
 * @Permission('course_management.view', 'course_management.edit')
 */
export const Permission = (...permissions: string[]) =>
  SetMetadata(PERMISSION_KEY, permissions);
