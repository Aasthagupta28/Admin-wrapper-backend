import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { softDeleteStatus } from '../../../../shared/enums/common.enums'
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { Aggregators } from '../aggregators'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { Companies } from '../companies'

@Entity({
  name: 'company_stamps',
  schema: 'ferry_company',
  comment: 'Store all the company stamp information'
})
export class CompanyStamps extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from company' })
    company_id: number

  @Index()
  @Column({
    type: 'integer',
    nullable: true,
    comment: 'Foreign Key from aggregator'
  })
    aggregator_id?: number | null

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
    comment: 'Name of the branch'
  })
    branch_name?: string | null

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
    comment: 'Stamp service type information'
  })
    service_type?: string | null

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
    comment: 'Stamp activity information'
  })
    activity?: string | null

  @Column({
    type: 'text',
    nullable: true,
    comment: 'Address of the stamp information'
  })
    address?: string | null

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
    comment: 'Region of the stamp information'
  })
    region?: string | null

  @Index()
  @Column({
    type: 'integer',
    nullable: true,
    comment: 'Foreign Key from countries'
  })
    country_id?: number | null

  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
    comment: 'Postal code'
  })
    postal_code?: string | null

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
    comment: 'VAT number'
  })
    vat_number?: string | null

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
    comment: 'Registration number'
  })
    registration_number?: string | null

  @ApiPropertyOptional({ example: softDeleteStatus.Active })
  @Column({
    type: 'smallint',
    nullable: true,
    comment: '0 = Inactive, 1 = Active'
  })
    status?: number | null

  // COMPANY
  @ManyToOne(() => Companies, (company) => company.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'company_id', referencedColumnName: 'id' }])
    company?: Companies

  // AGGREGATOR
  @ManyToOne(() => Aggregators, (aggregator) => aggregator.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'aggregator_id', referencedColumnName: 'id' }])
    aggregator?: Aggregators
}
