import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { Regions } from '../regions/regions.entity'
import { PortOffices } from './port-offices.entity'

@Entity({
  name: 'port_office_arrival_regions',
  schema: 'ferry_company',
  comment: 'Store all port offices arrival regions'
})
export class PortOfficeArrivalRegions extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from port_office' })
    port_office_id: number

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from region' })
    arrival_region_id: number

  // REGION
  @ManyToOne(() => Regions, (region) => region.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'arrival_region_id', referencedColumnName: 'id' }])
    region?: Regions

  // PORT OFFICE
  @ManyToOne(() => PortOffices, (portOffice) => portOffice.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'port_office_id', referencedColumnName: 'id' }])
    port_office?: PortOffices
}
