import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { aggregatorStatus } from '../../../../shared/enums/aggregators.enums'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { AggregatorCompanies, CompanyCommissions, CompanyStamps } from '../companies'

@Entity({
  name: 'aggregators',
  schema: 'ferry_aggregator',
  comment: 'Store all the aggregators of the world'
})
export class Aggregators extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @Column({ type: 'varchar', unique: true, comment: 'Name of the aggregator' })
    name: string

  @Column({ type: 'varchar', length: 20, nullable: true, comment: 'Code of the aggregator' })
    code?: string | null

  @ApiPropertyOptional({
    type: Number,
    description: getAllEnumValues(aggregatorStatus)
  })
  @Column({
    type: 'smallint',
    default: 1,
    comment: getAllEnumValues(aggregatorStatus)
  })
    status: number

  @Column({ type: 'varchar', nullable: true, default: null, comment: 'Website of the aggregator' })
    website?: string | null

  @Column({ type: 'smallint', default: 1, comment: 'Current health of the aggregator: 0=slow, 1=active, 2=not responded' })
    current_health?: number | null

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true, comment: 'Fees of the aggregator' })
    fees?: number | null

  // COMPANY COMMISSION
  @OneToMany(() => CompanyCommissions, (compCommission) => compCommission.company)
    company_commissions?: CompanyCommissions[]

  // AGGREGATOR COMPANIES
  @OneToMany(() => AggregatorCompanies, (aggregatorCompanies) => aggregatorCompanies.aggregator)
    aggregator_companies?: AggregatorCompanies[]

  // STAMPS
  @OneToMany(() => CompanyStamps, (companyStamp) => companyStamp.company)
    company_stamps?: CompanyStamps[]
}
