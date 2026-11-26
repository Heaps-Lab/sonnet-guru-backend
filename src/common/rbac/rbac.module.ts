/**
 * RBAC Module
 * Provides RBAC services, guards, and utilities
 */

import { Module, Global } from '@nestjs/common';
import { RBACService } from '../services/rbac.service';
import { PermissionGuard } from '../guards/permission.guard';

@Global()
@Module({
  providers: [RBACService, PermissionGuard],
  exports: [RBACService, PermissionGuard],
})
export class RBACModule {}
