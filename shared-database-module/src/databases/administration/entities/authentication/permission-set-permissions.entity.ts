import { ApiProperty } from '@nestjs/swagger'
import { permissionTypes } from '../../../../shared/enums/permission_types.enum'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { PermissionSets } from './permission-sets.entity'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { Modules } from '../common'

@Entity({ schema: 'authentication', name: 'permission_set_permissions', comment: 'Links permission sets to individual permissions.' })
export class PermissionSetPermissions extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({ type: 'int', nullable: true, comment: 'Foreign key from the common.module table' })
    module_id?: number

  @Index()
  @Column({ type: 'int', nullable: true, comment: 'Foreign key from the authentication.permission_sets table' })
    permission_set_id: number

  @ApiProperty({ example: 'description', description: getAllEnumValues(permissionTypes) })
  @Column({ type: 'smallint', comment: getAllEnumValues(permissionTypes) })
    permission: permissionTypes

  @ManyToOne(() => PermissionSets, (permissionSet) => permissionSet.id, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'permission_set_id', referencedColumnName: 'id' })
    permission_set?: PermissionSets | null

  @ManyToOne(() => Modules, (module) => module.id, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'module_id', referencedColumnName: 'id' })
    module?: Modules | null
}
