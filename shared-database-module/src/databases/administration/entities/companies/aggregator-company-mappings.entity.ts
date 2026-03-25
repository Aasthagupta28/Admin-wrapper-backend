import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Index } from 'typeorm'
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { AggregatorCompanies } from './aggregator-companies.entity'
import { Companies } from './'
import { BaseEntity } from '../../../../shared/entities/base-entity'

@Entity({
  name: 'aggregator_company_mappings',
  schema: 'ferry_company',
  comment: 'Store all the aggregators companies to our companies mapping info.'
})
export class AggregatorCompanyMappings extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({
    type: 'int',
    nullable: true,
    comment: 'Foreign Key from aggregator_companies'
  })
    aggregator_company_id?: number | null

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({
    type: 'int',
    nullable: true,
    comment: 'Foreign Key from companies'
  })
    company_id?: number | null

  @ApiPropertyOptional()
  @CreateDateColumn({ type: 'timestamp' })
    created_datetime?: Date

  @ApiPropertyOptional()
  @Column({ type: 'bigint', nullable: true })
    created_by?: number | null | string

  // AGGREGATOR COMPANIES
  @ManyToOne(() => AggregatorCompanies, (aggregatorCompany) => aggregatorCompany.id)
  @JoinColumn([
    {
      name: 'aggregator_company_id',
      referencedColumnName: 'id'
    }
  ])
    aggregator_company?: AggregatorCompanies

  // COMPANY
  @ManyToOne(() => Companies, (company) => company.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'company_id', referencedColumnName: 'id' }])
    company?: Companies
}
