import { ENTITY_TRANSFORMER } from '../../../../shared/functions/entity.helper'
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { Modules } from './module.entity'

@Entity({
  name: 'module_percentages',
  schema: 'common',
  comment: 'Store all modules and sub-modules percentage of data filled'
})
export class ModulePercentages extends BaseEntity {
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from module' })
    module_id: number

  @Index()
  @Column({
    type: 'int',
    nullable: true,
    comment: 'Id of specific entity which relate to percentage'
  })
    entity_id?: number | null

  @Column({
    type: 'decimal',
    nullable: true,
    precision: 6,
    scale: 2,
    comment: 'Percentage of data filled for specific record',
    transformer: ENTITY_TRANSFORMER.decimalTransformer
  })
    percentage_filled?: number | string | null

  // MODULE
  @ManyToOne(() => Modules, (module) => module.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'module_id', referencedColumnName: 'id' }])
    module?: Modules
}
