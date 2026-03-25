import { ApiProperty } from '@nestjs/swagger'
import { Column, Entity, Index, JoinColumn, OneToOne, PrimaryGeneratedColumn } from 'typeorm'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { Companies } from './companies.entity'

@Entity({
  name: 'company_webcheckin_details', // eslint-disable-line
  schema: 'ferry_company',
  comment: 'Store all company webcheckin information', // eslint-disable-line
})
export class CompanyWebCheckInDetails extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from company' })
    company_id: number

  @Column({ type: 'smallint', nullable: true, comment: '0 = No, 1 = Yes' })
  has_etickets?: number | null // eslint-disable-line

  @Column({ type: 'text', nullable: true, comment: 'Webcheckin URL' }) // eslint-disable-line
  webcheckin_url?: string | null // eslint-disable-line

  @Column({
    type: 'smallint',
    nullable: true,
    comment: 'Store webcheckin enable hours before the travel date', // eslint-disable-line
  })
  webcheckin_enable_hours?: number | null // eslint-disable-line

  // COMPANY
  @OneToOne(() => Companies, (company) => company.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'company_id', referencedColumnName: 'id' }])
    company?: Companies
}
