import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { ENTITY_TRANSFORMER } from '../../../../shared/functions/entity.helper'
import { Aggregators } from '../aggregators/aggregators.entity'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { Companies } from './companies.entity'

@Entity({
  name: 'company_commissions',
  schema: 'ferry_company',
  comment: 'Store company commission information'
})
export class CompanyCommissions extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from company' })
    company_id: number

  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from aggregators' })
    aggregator_id: number

  @Column({
    type: 'decimal',
    precision: 3,
    scale: 2,
    comment: 'Company percentage',
    transformer: ENTITY_TRANSFORMER.decimalTransformer
  })
    commission_percentage: number | string

  @ApiPropertyOptional({ example: 1 })
  @Column({
    type: 'smallint',
    default: 0,
    comment: 'Aggregator selection per company? 0 = No, 1 = Yes'
  })
    aggregator_selection_per_company: number

  // RELATIONSHIPS

  @ManyToOne(() => Companies, (company) => company.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'company_id', referencedColumnName: 'id' })
    company?: Companies | null

  @ManyToOne(() => Aggregators, (aggregator) => aggregator.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'aggregator_id', referencedColumnName: 'id' })
    aggregator?: Aggregators | null
}
