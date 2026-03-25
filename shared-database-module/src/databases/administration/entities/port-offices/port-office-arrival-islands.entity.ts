import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { Islands } from '../islands/islands.entity'
import { PortOffices } from './port-offices.entity'

@Entity({
  name: 'port_office_arrival_islands',
  schema: 'ferry_company',
  comment: 'Store all port offices arrival islands'
})
export class PortOfficeArrivalIslands {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from port_office' })
    port_office_id: number

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from island' })
    arrival_island_id: number

  @ApiPropertyOptional()
  @CreateDateColumn({ type: 'timestamp' })
    created_datetime?: Date

  @ApiPropertyOptional()
  @Column({ type: 'bigint', nullable: true })
    created_by?: number | null | string

  // ISLAND
  @ManyToOne(() => Islands, (island) => island.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'arrival_island_id', referencedColumnName: 'id' }])
    island?: Islands

  // PORT OFFICE
  @ManyToOne(() => PortOffices, (portOffice) => portOffice.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'port_office_id', referencedColumnName: 'id' }])
    port_office?: PortOffices
}
