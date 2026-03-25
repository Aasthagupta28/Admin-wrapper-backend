import { ApiProperty } from '@nestjs/swagger'
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { ENTITY_TRANSFORMER } from '../../../../shared/functions/entity.helper'
import { Aggregators } from '../aggregators/aggregators.entity'
import { Companies } from './companies.entity'
import { BaseEntity } from '../../../../shared/entities/base-entity'
@Entity({
  name: 'company_incentives',
  schema: 'ferry_company',
  comment: 'Store Company Incentives for specific year and tier'
})
export class CompanyIncentives extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from company' })
    company_id: number

  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from aggregator' })
    aggregator_id: number

  @Column({ type: 'integer', comment: 'Define a specific year' })
    year: number

  @Column({ type: 'varchar', length: 50, comment: 'Define a specific tier' })
    tier: string

  @Column({
    type: 'decimal',
    precision: 15,
    scale: 2,
    comment: 'Minimum amount of sales for this tier in Euros',
    transformer: ENTITY_TRANSFORMER.decimalTransformer
  })
    min_sales: number | string

  @Column({
    type: 'decimal',
    precision: 5,
    scale: 4,
    comment: 'Incentive rate in percentage',
    transformer: ENTITY_TRANSFORMER.decimalTransformer
  })
    incentive_rate: number | string

  @Column({
    type: 'decimal',
    precision: 5,
    scale: 4,
    comment: 'Percentage of target achieved',
    transformer: ENTITY_TRANSFORMER.decimalTransformer
  })
    target_status: number | string

  // Relationships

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
