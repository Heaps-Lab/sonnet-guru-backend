/**
 * RBAC Permissions - Centralized permission definitions
 * All permissions are defined as constants and grouped by category
 */

export enum PermissionCategory {
  // Admin Dashboard
  DASHBOARD = 'dashboard',

  // Course Management
  COURSE_MANAGEMENT = 'course_management',

  // Teacher Management
  TEACHER_MANAGEMENT = 'teacher_management',

  // Student Management
  STUDENT_MANAGEMENT = 'student_management',

  // Enrollment Management
  ENROLLMENT = 'enrollment',

  // Payment Management
  PAYMENT = 'payment',

  // Order Management
  ORDER = 'order',

  // Coupon Management
  COUPON = 'coupon',

  // Exam Management
  EXAM = 'exam',

  // Question Bank
  QUESTION_BANK = 'question_bank',

  // Certificate Management
  CERTIFICATE = 'certificate',

  // Blog Management
  BLOG = 'blog',

  // Support Tickets
  SUPPORT = 'support',

  // Reports
  REPORTS = 'reports',

  // Website Content
  WEBSITE_CONTENT = 'website_content',

  // Settings
  SETTINGS = 'settings',

  // Books Management
  BOOKS = 'books',

  // User Management
  USER_MANAGEMENT = 'user_management',
}

export enum PermissionAction {
  VIEW = 'view',
  CREATE = 'create',
  EDIT = 'edit',
  DELETE = 'delete',
  APPROVE = 'approve',
  PUBLISH = 'publish',
  DEACTIVATE = 'deactivate',
  ACTIVATE = 'activate',
  MANAGE = 'manage',
}

/**
 * Permission interface
 */
export interface IPermission {
  id: string;
  category: PermissionCategory;
  action: PermissionAction;
  slug: string;
  description: string;
}

/**
 * All permissions array - Define ALL system permissions here
 */
export const ALL_PERMISSIONS: IPermission[] = [
  // Dashboard Permissions
  {
    id: 'dashboard_view',
    category: PermissionCategory.DASHBOARD,
    action: PermissionAction.VIEW,
    slug: 'dashboard.view',
    description: 'View admin dashboard and KPIs',
  },

  // Course Management Permissions
  {
    id: 'course_view',
    category: PermissionCategory.COURSE_MANAGEMENT,
    action: PermissionAction.VIEW,
    slug: 'course_management.view',
    description: 'View all courses',
  },
  {
    id: 'course_create',
    category: PermissionCategory.COURSE_MANAGEMENT,
    action: PermissionAction.CREATE,
    slug: 'course_management.create',
    description: 'Create new courses',
  },
  {
    id: 'course_edit',
    category: PermissionCategory.COURSE_MANAGEMENT,
    action: PermissionAction.EDIT,
    slug: 'course_management.edit',
    description: 'Edit existing courses',
  },
  {
    id: 'course_delete',
    category: PermissionCategory.COURSE_MANAGEMENT,
    action: PermissionAction.DELETE,
    slug: 'course_management.delete',
    description: 'Delete courses',
  },
  {
    id: 'course_approve',
    category: PermissionCategory.COURSE_MANAGEMENT,
    action: PermissionAction.APPROVE,
    slug: 'course_management.approve',
    description: 'Approve/Reject submitted courses',
  },
  {
    id: 'course_publish',
    category: PermissionCategory.COURSE_MANAGEMENT,
    action: PermissionAction.PUBLISH,
    slug: 'course_management.publish',
    description: 'Publish/Unpublish courses',
  },

  // Teacher Management Permissions
  {
    id: 'teacher_view',
    category: PermissionCategory.TEACHER_MANAGEMENT,
    action: PermissionAction.VIEW,
    slug: 'teacher_management.view',
    description: 'View teacher profiles',
  },
  {
    id: 'teacher_create',
    category: PermissionCategory.TEACHER_MANAGEMENT,
    action: PermissionAction.CREATE,
    slug: 'teacher_management.create',
    description: 'Create teacher accounts',
  },
  {
    id: 'teacher_edit',
    category: PermissionCategory.TEACHER_MANAGEMENT,
    action: PermissionAction.EDIT,
    slug: 'teacher_management.edit',
    description: 'Edit teacher information',
  },
  {
    id: 'teacher_delete',
    category: PermissionCategory.TEACHER_MANAGEMENT,
    action: PermissionAction.DELETE,
    slug: 'teacher_management.delete',
    description: 'Delete teacher accounts',
  },
  {
    id: 'teacher_deactivate',
    category: PermissionCategory.TEACHER_MANAGEMENT,
    action: PermissionAction.DEACTIVATE,
    slug: 'teacher_management.deactivate',
    description: 'Deactivate teacher accounts',
  },

  // Student Management Permissions
  {
    id: 'student_view',
    category: PermissionCategory.STUDENT_MANAGEMENT,
    action: PermissionAction.VIEW,
    slug: 'student_management.view',
    description: 'View student profiles',
  },
  {
    id: 'student_create',
    category: PermissionCategory.STUDENT_MANAGEMENT,
    action: PermissionAction.CREATE,
    slug: 'student_management.create',
    description: 'Create student accounts',
  },
  {
    id: 'student_edit',
    category: PermissionCategory.STUDENT_MANAGEMENT,
    action: PermissionAction.EDIT,
    slug: 'student_management.edit',
    description: 'Edit student information',
  },
  {
    id: 'student_delete',
    category: PermissionCategory.STUDENT_MANAGEMENT,
    action: PermissionAction.DELETE,
    slug: 'student_management.delete',
    description: 'Delete student accounts',
  },
  {
    id: 'student_deactivate',
    category: PermissionCategory.STUDENT_MANAGEMENT,
    action: PermissionAction.DEACTIVATE,
    slug: 'student_management.deactivate',
    description: 'Deactivate student accounts',
  },

  // Enrollment Permissions
  {
    id: 'enrollment_view',
    category: PermissionCategory.ENROLLMENT,
    action: PermissionAction.VIEW,
    slug: 'enrollment.view',
    description: 'View enrollment records',
  },
  {
    id: 'enrollment_create',
    category: PermissionCategory.ENROLLMENT,
    action: PermissionAction.CREATE,
    slug: 'enrollment.create',
    description: 'Create manual enrollments',
  },
  {
    id: 'enrollment_edit',
    category: PermissionCategory.ENROLLMENT,
    action: PermissionAction.EDIT,
    slug: 'enrollment.edit',
    description: 'Edit enrollment status',
  },
  {
    id: 'enrollment_delete',
    category: PermissionCategory.ENROLLMENT,
    action: PermissionAction.DELETE,
    slug: 'enrollment.delete',
    description: 'Delete enrollments',
  },

  // Payment Permissions
  {
    id: 'payment_view',
    category: PermissionCategory.PAYMENT,
    action: PermissionAction.VIEW,
    slug: 'payment.view',
    description: 'View payment transactions',
  },
  {
    id: 'payment_verify',
    category: PermissionCategory.PAYMENT,
    action: PermissionAction.EDIT,
    slug: 'payment.verify',
    description: 'Verify manual payments',
  },
  {
    id: 'payment_refund',
    category: PermissionCategory.PAYMENT,
    action: PermissionAction.MANAGE,
    slug: 'payment.refund',
    description: 'Process refunds',
  },

  // Order Permissions
  {
    id: 'order_view',
    category: PermissionCategory.ORDER,
    action: PermissionAction.VIEW,
    slug: 'order.view',
    description: 'View orders',
  },
  {
    id: 'order_manage',
    category: PermissionCategory.ORDER,
    action: PermissionAction.MANAGE,
    slug: 'order.manage',
    description: 'Manage order and invoice statuses',
  },

  // Coupon Permissions
  {
    id: 'coupon_view',
    category: PermissionCategory.COUPON,
    action: PermissionAction.VIEW,
    slug: 'coupon.view',
    description: 'View coupons',
  },
  {
    id: 'coupon_create',
    category: PermissionCategory.COUPON,
    action: PermissionAction.CREATE,
    slug: 'coupon.create',
    description: 'Create coupons',
  },
  {
    id: 'coupon_edit',
    category: PermissionCategory.COUPON,
    action: PermissionAction.EDIT,
    slug: 'coupon.edit',
    description: 'Edit coupons',
  },
  {
    id: 'coupon_delete',
    category: PermissionCategory.COUPON,
    action: PermissionAction.DELETE,
    slug: 'coupon.delete',
    description: 'Delete coupons',
  },

  // Exam Permissions
  {
    id: 'exam_view',
    category: PermissionCategory.EXAM,
    action: PermissionAction.VIEW,
    slug: 'exam.view',
    description: 'View exams',
  },
  {
    id: 'exam_create',
    category: PermissionCategory.EXAM,
    action: PermissionAction.CREATE,
    slug: 'exam.create',
    description: 'Create exams',
  },
  {
    id: 'exam_edit',
    category: PermissionCategory.EXAM,
    action: PermissionAction.EDIT,
    slug: 'exam.edit',
    description: 'Edit exam schedules and rules',
  },
  {
    id: 'exam_manage_results',
    category: PermissionCategory.EXAM,
    action: PermissionAction.MANAGE,
    slug: 'exam.manage_results',
    description: 'Manage exam results',
  },

  // Question Bank Permissions
  {
    id: 'question_bank_view',
    category: PermissionCategory.QUESTION_BANK,
    action: PermissionAction.VIEW,
    slug: 'question_bank.view',
    description: 'View questions',
  },
  {
    id: 'question_bank_create',
    category: PermissionCategory.QUESTION_BANK,
    action: PermissionAction.CREATE,
    slug: 'question_bank.create',
    description: 'Create questions',
  },
  {
    id: 'question_bank_edit',
    category: PermissionCategory.QUESTION_BANK,
    action: PermissionAction.EDIT,
    slug: 'question_bank.edit',
    description: 'Edit questions',
  },
  {
    id: 'question_bank_delete',
    category: PermissionCategory.QUESTION_BANK,
    action: PermissionAction.DELETE,
    slug: 'question_bank.delete',
    description: 'Delete questions',
  },

  // Certificate Permissions
  {
    id: 'certificate_view',
    category: PermissionCategory.CERTIFICATE,
    action: PermissionAction.VIEW,
    slug: 'certificate.view',
    description: 'View certificates',
  },
  {
    id: 'certificate_manage',
    category: PermissionCategory.CERTIFICATE,
    action: PermissionAction.MANAGE,
    slug: 'certificate.manage',
    description: 'Manage certificate templates and issuance',
  },

  // Blog Permissions
  {
    id: 'blog_view',
    category: PermissionCategory.BLOG,
    action: PermissionAction.VIEW,
    slug: 'blog.view',
    description: 'View blog posts',
  },
  {
    id: 'blog_create',
    category: PermissionCategory.BLOG,
    action: PermissionAction.CREATE,
    slug: 'blog.create',
    description: 'Create blog posts',
  },
  {
    id: 'blog_edit',
    category: PermissionCategory.BLOG,
    action: PermissionAction.EDIT,
    slug: 'blog.edit',
    description: 'Edit blog posts',
  },
  {
    id: 'blog_delete',
    category: PermissionCategory.BLOG,
    action: PermissionAction.DELETE,
    slug: 'blog.delete',
    description: 'Delete blog posts',
  },
  {
    id: 'blog_publish',
    category: PermissionCategory.BLOG,
    action: PermissionAction.PUBLISH,
    slug: 'blog.publish',
    description: 'Publish/Unpublish blog posts',
  },

  // Support Permissions
  {
    id: 'support_view',
    category: PermissionCategory.SUPPORT,
    action: PermissionAction.VIEW,
    slug: 'support.view',
    description: 'View support tickets',
  },
  {
    id: 'support_manage',
    category: PermissionCategory.SUPPORT,
    action: PermissionAction.MANAGE,
    slug: 'support.manage',
    description: 'Manage and respond to support tickets',
  },

  // Reports Permissions
  {
    id: 'reports_view',
    category: PermissionCategory.REPORTS,
    action: PermissionAction.VIEW,
    slug: 'reports.view',
    description: 'View and export reports',
  },

  // Website Content Permissions
  {
    id: 'website_content_view',
    category: PermissionCategory.WEBSITE_CONTENT,
    action: PermissionAction.VIEW,
    slug: 'website_content.view',
    description: 'View website content',
  },
  {
    id: 'website_content_edit',
    category: PermissionCategory.WEBSITE_CONTENT,
    action: PermissionAction.EDIT,
    slug: 'website_content.edit',
    description: 'Edit website content',
  },

  // Settings Permissions
  {
    id: 'settings_view',
    category: PermissionCategory.SETTINGS,
    action: PermissionAction.VIEW,
    slug: 'settings.view',
    description: 'View application settings',
  },
  {
    id: 'settings_edit',
    category: PermissionCategory.SETTINGS,
    action: PermissionAction.EDIT,
    slug: 'settings.edit',
    description: 'Edit application settings',
  },

  // Books Permissions
  {
    id: 'books_view',
    category: PermissionCategory.BOOKS,
    action: PermissionAction.VIEW,
    slug: 'books.view',
    description: 'View books',
  },
  {
    id: 'books_create',
    category: PermissionCategory.BOOKS,
    action: PermissionAction.CREATE,
    slug: 'books.create',
    description: 'Create books',
  },
  {
    id: 'books_edit',
    category: PermissionCategory.BOOKS,
    action: PermissionAction.EDIT,
    slug: 'books.edit',
    description: 'Edit books',
  },
  {
    id: 'books_delete',
    category: PermissionCategory.BOOKS,
    action: PermissionAction.DELETE,
    slug: 'books.delete',
    description: 'Delete books',
  },

  // User Management Permissions (Admin/Teacher/User Management)
  {
    id: 'user_management_view',
    category: PermissionCategory.USER_MANAGEMENT,
    action: PermissionAction.VIEW,
    slug: 'user_management.view',
    description: 'View all users',
  },
  {
    id: 'user_management_create',
    category: PermissionCategory.USER_MANAGEMENT,
    action: PermissionAction.CREATE,
    slug: 'user_management.create',
    description: 'Create users',
  },
  {
    id: 'user_management_edit',
    category: PermissionCategory.USER_MANAGEMENT,
    action: PermissionAction.EDIT,
    slug: 'user_management.edit',
    description: 'Edit user information',
  },
  {
    id: 'user_management_delete',
    category: PermissionCategory.USER_MANAGEMENT,
    action: PermissionAction.DELETE,
    slug: 'user_management.delete',
    description: 'Delete users',
  },
  {
    id: 'user_management_deactivate',
    category: PermissionCategory.USER_MANAGEMENT,
    action: PermissionAction.DEACTIVATE,
    slug: 'user_management.deactivate',
    description: 'Deactivate users',
  },
  {
    id: 'user_management_activate',
    category: PermissionCategory.USER_MANAGEMENT,
    action: PermissionAction.ACTIVATE,
    slug: 'user_management.activate',
    description: 'Activate users',
  },
];

/**
 * Get permissions by category
 */
export function getPermissionsByCategory(
  category: PermissionCategory,
): IPermission[] {
  return ALL_PERMISSIONS.filter((p) => p.category === category);
}

/**
 * Get permissions by action
 */
export function getPermissionsByAction(action: PermissionAction): IPermission[] {
  return ALL_PERMISSIONS.filter((p) => p.action === action);
}

/**
 * Get permission by slug
 */
export function getPermissionBySlug(slug: string): IPermission | undefined {
  return ALL_PERMISSIONS.find((p) => p.slug === slug);
}
