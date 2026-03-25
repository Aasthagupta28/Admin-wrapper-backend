import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { softDeleteStatus } from '../../../../shared/enums/common.enums'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'
import { Aggregators } from '../aggregators/aggregators.entity'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { AggregatorCompanyMappings } from './aggregator-company-mappings.entity'

@Entity({
  name: 'aggregator_companies',
  schema: 'ferry_company',
  comment: 'Store all the companies received from aggregator API call'
})
export class AggregatorCompanies extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({
    type: 'int',
    nullable: true,
    comment: 'Foreign Key from aggregators'
  })
    aggregator_id?: number | null

  @ApiProperty({ example: 1 })
  @Index()
  @Column({ type: 'varchar', length: 50, comment: 'Foreign Key from company' })
    code: string

  @ApiProperty({ example: 'ACME Corp' })
  @Column({
    type: 'varchar',
    length: 255,
    comment: 'Company name received from aggregator API call'
  })
    name: string

  @ApiProperty({
    type: Boolean,
    default: false,
    description: 'Is newly added Company'
  })
  @Column({
    type: 'boolean',
    default: false,
    comment: 'Is newly added Company'
  })
    is_new: boolean

  @ApiProperty({
    type: Boolean,
    default: false,
    description: 'Mark companies fetched from the latest cron but not yet confirmed as permanent'
  })
  @Column({
    type: 'boolean',
    default: false,
    comment: 'Mark companies fetched from the latest cron but not yet confirmed as permanent'
  })
    is_temporary: boolean

  @Column({
    type: 'boolean',
    default: false,
    comment: 'Indicates if the company is deleted from the aggregator API'
  })
    is_deleted_from_aggregator: boolean

  @ApiProperty({
    type: Boolean,
    default: false,
    description: 'To enable or disable selling of a specific company from an aggregator'
  })
  @Column({
    type: 'boolean',
    default: false,
    comment: 'To enable or disable selling of a specific company from an aggregator'
  })
    is_selling: boolean

  @ApiProperty({
    type: Number,
    description: getAllEnumValues(softDeleteStatus)
  })
  @Column({
    type: 'smallint',
    default: softDeleteStatus.Active,
    comment: getAllEnumValues(softDeleteStatus)
  })
    status: number

  // AGGREGATOR
  @ManyToOne(() => Aggregators, (aggregator) => aggregator.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'aggregator_id', referencedColumnName: 'id' }])
    aggregator?: Aggregators

  // AGGREGATOR COMPANY MAPPINGS
  @OneToMany(() => AggregatorCompanyMappings, (aggregatorCompanyMapping) => aggregatorCompanyMapping.aggregator_company)
    aggregator_company_mappings?: AggregatorCompanyMappings[]
}
