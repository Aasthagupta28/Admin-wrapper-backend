import { SetMetadata } from '@nestjs/common'
import { permissionTypes } from '../enums/permission_types.enum'

export const MODULE_PERMISSIONS_KEY = 'moduleRolePermissions'

// Updated decorator to accept module name and a single role
export const MODULE_PERMISSIONS = (moduleName: string, permissionType: permissionTypes) => SetMetadata(MODULE_PERMISSIONS_KEY, { moduleName, permissionType })
