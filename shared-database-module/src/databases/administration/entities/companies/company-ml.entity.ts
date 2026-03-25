import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { softDeleteStatus } from '../../../../shared/enums/common.enums'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { Companies } from './companies.entity'

@Entity({
  name: 'company_ml',
  schema: 'ferry_company',
  comment: 'Store all travel services company name in the multi language'
})
export class CompanyMl extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    company_ml_id: number

  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from company' })
    company_id: number

  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from language' })
    language_id: number

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
    comment: 'Company name. Our custom MAPPED Company name in multi language'
  })
    company_name?: string | null

  @Column({
    type: 'text',
    nullable: true,
    comment: 'Pet policy in multi language'
  })
    pet_policy?: string | null

  @Column({
    type: 'text',
    nullable: true,
    comment: 'Webcheckin multi language URL', // eslint-disable-line
  })
  webcheckin_url?: string | null // eslint-disable-line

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
}
