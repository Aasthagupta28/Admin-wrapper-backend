import { ApiProperty } from '@nestjs/swagger'
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { ModuleColumns } from './module-columns.entity'
import { AdminUsers } from '../admin-users/admin-users.entity'

@Entity({
  name: 'module_column_settings',
  schema: 'common',
  comment: 'Store column visibility settings for all modules'
})
export class ModuleColumnSettings extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @ApiProperty({ description: 'Primary Key Id of admin_users', example: 1 })
  @Column({ type: 'integer', nullable: true, comment: 'PK Id of admin_users' })
    admin_user_id?: number | null

  @Index()
  @ApiProperty({ description: 'Foreign key from the common.fields table', example: 1 })
  @Column({ type: 'integer', comment: 'Foreign key from the common.fields table' })
    column_id: number

  @ApiProperty({ description: 'Visibility flag (true = shown, false = hidden)', example: true })
  @Column({ type: 'boolean', default: true, comment: 'Visibility flag (true = shown, false = hidden)' })
    is_visible: boolean

  // relations
  @ManyToOne(() => AdminUsers, (adminUsers) => adminUsers.id, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'admin_user_id', referencedColumnName: 'id' })
    admin_user?: AdminUsers | null

  @ManyToOne(() => ModuleColumns, (moduleColumns) => moduleColumns.id, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'column_id', referencedColumnName: 'id' })
    column?: ModuleColumns | null
}
