import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { Companies } from '../companies'
import { PortOffices } from './port-offices.entity'

@Entity({
  name: 'port_office_companies',
  schema: 'ferry_company',
  comment: 'Store all port offices companies'
})
export class PortOfficeCompanies {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from port_office' })
    port_office_id: number

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from company' })
    company_id: number

  @ApiPropertyOptional()
  @CreateDateColumn({ type: 'timestamp' })
    created_datetime?: Date

  @ApiPropertyOptional()
  @Column({ type: 'bigint', nullable: true })
    created_by?: number | null | string

  // COMPANY
  @ManyToOne(() => Companies, (company) => company.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'company_id', referencedColumnName: 'id' }])
    company?: Companies

  // COUNTRY
  @ManyToOne(() => PortOffices, (portOffice) => portOffice.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'port_office_id', referencedColumnName: 'id' }])
    port_office?: PortOffices
}
