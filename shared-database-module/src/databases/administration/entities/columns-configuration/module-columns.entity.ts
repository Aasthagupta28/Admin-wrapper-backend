import { ApiProperty } from '@nestjs/swagger'
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { moduleColumnsType } from '../../../../shared/enums/module-columns.enums '
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'
import { Modules } from '../common'

@Entity({
  name: 'module_columns',
  schema: 'common',
  comment: 'Store columns for all modules'
})
export class ModuleColumns extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @ApiProperty({ description: 'Foreign key from the common.modules table', example: 1 })
  @Column({ type: 'integer', comment: 'Foreign key from the common.modules table' })
    module_id: number

  @ApiProperty({ description: 'Name of the column, i.e. "Liknoss Code"', example: 'Liknoss Code' })
  @Column({ type: 'varchar', length: 255, comment: 'Name of column, i.e. "Liknoss Code"' })
    name: string

  @ApiProperty({ description: getAllEnumValues(moduleColumnsType), example: 1 })
  @Column({ type: 'smallint', default: 1, comment: getAllEnumValues(moduleColumnsType) })
    type: moduleColumnsType

  @ApiProperty({ description: 'Actual column name in the table, i.e. "aggregator_code"', example: 'aggregator_code' })
  @Column({ type: 'varchar', length: 255, comment: 'Actual column name of table, i.e. "aggregator_code"' })
    actual_column_name?: string | null

  @ApiProperty({ description: 'Reference for dynamic columns, i.e. "Liknoss"', example: 'Liknoss' })
  @Column({ type: 'varchar', length: 255, nullable: true, comment: 'Reference of dynamic column, i.e. "Liknoss"' })
    reference?: string | null

  @Column({ type: 'boolean', default: false, comment: "Indicates if this column's visibility can not be modify via setting" })
    is_fixed: boolean

  @ApiProperty({ description: 'Indicates if default status was visible or not', example: true })
  @Column({ type: 'boolean', default: true, comment: 'Indicates if default status was visible or not' })
    is_default_visible: boolean

  @Column({ type: 'smallint', nullable: true, comment: 'Order of column' })
    priority_order?: number | null

  @ManyToOne(() => Modules, (modules) => modules.id, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'module_id', referencedColumnName: 'id' })
    column?: Modules | null
}
