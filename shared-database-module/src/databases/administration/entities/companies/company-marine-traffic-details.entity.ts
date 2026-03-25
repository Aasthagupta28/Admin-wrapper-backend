import { ApiProperty } from '@nestjs/swagger'
import { Column, Entity, Index, JoinColumn, OneToOne, PrimaryGeneratedColumn } from 'typeorm'
import { Companies } from './companies.entity'
import { BaseEntity } from '../../../../shared/entities/base-entity'

@Entity({
  name: 'company_marine_traffic_details',
  schema: 'ferry_company',
  comment: 'Store all the company marine traffic information'
})
export class CompanyMarineTrafficDetails extends BaseEntity {
  @ApiProperty()
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({ type: 'int', comment: 'Foreign Key from company' })
    company_id: number

  @Index()
  @Column({ type: 'text', comment: 'Marine traffic id or URL from provider' })
    marine_traffic_id: string

  @Index()
  @Column({
    type: 'text',
    nullable: true,
    comment: 'Company finder id from provider'
  })
    company_finder_id?: string | null

  @Index()
  @Column({
    type: 'text',
    nullable: true,
    comment: 'Company "my ship tracking" id from provider'
  })
    myship_tracking_id?: string | null

  @Column({
    type: 'text',
    nullable: true,
    comment: 'Company live tracking id from provider'
  })
    live_tracking_map_url?: string | null

  // COMPANY
  @OneToOne(() => Companies, (company) => company.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'company_id', referencedColumnName: 'id' }])
    company?: Companies
}
