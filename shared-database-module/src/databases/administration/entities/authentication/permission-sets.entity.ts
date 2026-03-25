import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { PermissionSetPermissions } from './permission-set-permissions.entity'

@Entity({ schema: 'authentication', name: 'permission_sets', comment: 'Stores predefined sets of permissions that can be assigned to users.' })
export class PermissionSets extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @ApiProperty({ example: 'name', description: 'Unique name of the permission set' })
  @Column({ type: 'varchar', length: 255, comment: 'Unique name of the permission set' })
    name: string

  @ApiProperty({ example: 'description', description: 'Description of the permission set' })
  @Column({ type: 'varchar', nullable: true, comment: 'Description of the permission set' })
    description?: string | null

  @ApiPropertyOptional({ type: Number, description: '0 = Inactive, 1 = Active' })
  @Column({ type: 'smallint', default: 1, comment: '0 = Inactive, 1 = Active' })
    status: number

  @OneToMany(() => PermissionSetPermissions, (permissionSetPermissions) => permissionSetPermissions.permission_set)
    permission_set_permissions: PermissionSetPermissions[]
}
