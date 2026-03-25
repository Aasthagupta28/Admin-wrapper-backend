import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { softDeleteStatus } from '../../../../shared/enums/common.enums'
import { ENTITY_TRANSFORMER } from '../../../../shared/functions/entity.helper'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'
import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { PortOfficeContacts } from '../company-contacts/port-office-contacts.entity'
import { Countries } from '../countries/countries.entity'
import { Islands } from '../islands/islands.entity'
import { PortOfficeArrivalRegions } from './port-office-arrival-regions.entity'
import { PortOfficeArrivalIslands } from './port-office-arrival-islands.entity'
import { PortOfficeCompanies } from './port-office-companies.entity'
import { PortOfficeVessels } from './port-office-vessels.entity'

@Entity({
  name: 'port_offices',
  schema: 'ferry_company',
  comment: 'Store all port offices'
})
export class PortOffices extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({
    type: 'integer',
    nullable: true,
    comment: 'Foreign Key from island'
  })
    departure_island_id?: number | null

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({
    type: 'integer',
    nullable: true,
    comment: 'Foreign Key from country'
  })
    country_id?: number | null

  @ApiPropertyOptional({ example: 'Office Name' })
  @Column({
    type: 'varchar',
    nullable: true,
    length: 255,
    comment: 'Name of the office'
  })
    office_name?: string | null

  @ApiPropertyOptional({ example: 'Address' })
  @Column({ type: 'text', nullable: true, comment: 'Address of the offices.' })
    address?: string | null

  @ApiPropertyOptional({ example: 'City Name' })
  @Column({ type: 'varchar', nullable: true, comment: 'City name' })
    city_name?: string | null

  @ApiPropertyOptional({ example: 'Postal Code' })
  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
    comment: 'Postal Code of the branch'
  })
    postal_code?: string | null

  @ApiPropertyOptional({ example: 'Notes' })
  @Column({ type: 'text', comment: 'Notes', nullable: true })
    notes?: string | null

  @ApiPropertyOptional({ example: 'Latitude' })
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    comment: 'Latitude of the company branch',
    transformer: ENTITY_TRANSFORMER.decimalTransformer
  })
    latitude?: number | string | null

  @ApiPropertyOptional({ example: 'Longitude' })
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    comment: 'Longitude of the company branch',
    transformer: ENTITY_TRANSFORMER.decimalTransformer
  })
    longitude?: number | string | null

  @ApiPropertyOptional({ example: true })
  @Column({
    type: 'boolean',
    default: false,
    comment: 'Is map confirmed by Office'
  })
    is_map_confirmed_by_office?: boolean | null

  @ApiPropertyOptional({ example: true })
  @Column({
    type: 'boolean',
    default: false,
    comment: 'Indicates if port office depends on vessels'
  })
    is_depends_on_vessel?: boolean | null

  @ApiPropertyOptional({ example: 'Test' })
  @Column({
    type: 'varchar',
    length: 1048,
    nullable: true,
    comment: 'Webpage of the company office'
  })
    web_page?: string | null

  @ApiPropertyOptional({ example: 'test@test.com' })
  @Column({
    type: 'varchar',
    nullable: true,
    comment: 'Email of the company office'
  })
    email?: string | null

  @ApiPropertyOptional({ example: softDeleteStatus.Active })
  @Column({
    type: 'smallint',
    default: softDeleteStatus.Active,
    comment: getAllEnumValues(softDeleteStatus)
  })
    status?: number | null

  // ISLAND
  @ManyToOne(() => Islands, (island) => island.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'departure_island_id', referencedColumnName: 'id' }])
    departure_island?: Islands | null

  // COUNTRY
  @ManyToOne(() => Countries, (country) => country.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'country_id', referencedColumnName: 'id' }])
    country?: Countries | null

  // ARRIVAL REGIONS
  @OneToMany(() => PortOfficeArrivalRegions, (portOfficeArrivalRegion) => portOfficeArrivalRegion.port_office)
    arrival_regions?: PortOfficeArrivalRegions[] | null

  // ARRIVAL ISLANDS
  @OneToMany(() => PortOfficeArrivalIslands, (portOfficeArrivalIsland) => portOfficeArrivalIsland.port_office)
    arrival_islands?: PortOfficeArrivalIslands[] | null

  // VESSELS
  @OneToMany(() => PortOfficeVessels, (portOfficeVessel) => portOfficeVessel.port_office)
    vessels?: PortOfficeVessels[] | null

  // COMPANIES
  @OneToMany(() => PortOfficeCompanies, (portOfficeCompany) => portOfficeCompany.port_office)
    companies?: PortOfficeCompanies[] | null

  // CONTACTS
  @OneToMany(() => PortOfficeContacts, (portOfficeContact) => portOfficeContact.port_office)
    contacts?: PortOfficeContacts[] | null
}
