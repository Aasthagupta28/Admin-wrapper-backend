import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { BaseEntity, Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { PortOffices } from './port-offices.entity'

@Entity({
  name: 'port_office_vessels',
  schema: 'ferry_company',
  comment: 'Store all port offices vessels'
})
export class PortOfficeVessels extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from port_office' })
    port_office_id: number

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from vessel' })
    vessel_id: number

  // PORT OFFICE
  @ManyToOne(() => PortOffices, (portOffice) => portOffice.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'port_office_id', referencedColumnName: 'id' }])
    port_office?: PortOffices
}
