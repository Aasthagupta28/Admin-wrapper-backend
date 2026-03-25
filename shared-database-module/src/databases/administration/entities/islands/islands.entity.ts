import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { softDeleteStatus } from '../../../../shared/enums/common.enums'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'
import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { Regions } from '../regions/regions.entity'
import { ENTITY_TRANSFORMER } from '../../../../shared/functions/entity.helper'
import { Countries } from '../countries/countries.entity'
// import { Ports } from '../../ports/entities/ports.entity'

@Entity({ name: 'islands', schema: 'common', comment: 'Store all the islands' })
export class Islands extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({ type: 'integer', nullable: true, comment: 'Foreign Key from regions' })
    region_id?: number | null

  @Index()
  @Column({ type: 'integer', nullable: true, comment: 'Foreign Key from countries' })
    country_id?: number | null

  @Column({ type: 'varchar', length: 255, comment: 'Name of the island in English' })
    name: string

  @Column({ type: 'varchar', nullable: true, length: 255, comment: 'Code of the island' })
    code?: string | null

  @Column({ type: 'int', nullable: true, comment: 'Order of the island' })
    priority_order?: number | null

  @ApiProperty({ description: '0 = Inactive, 1 = Active', example: 1 })
  @Column({ type: 'smallint', default: softDeleteStatus.Active, comment: getAllEnumValues(softDeleteStatus) })
    status?: softDeleteStatus | null

  @ApiPropertyOptional({ example: 'Latitude' })
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    comment: 'Latitude of the island',
    transformer: ENTITY_TRANSFORMER.decimalTransformer
  })
    latitude?: number | null

  @ApiPropertyOptional({ example: 'Longitude' })
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    comment: 'Longitude of the island',
    transformer: ENTITY_TRANSFORMER.decimalTransformer
  })
    longitude?: number | null

  // COUNTRY
  @ManyToOne(() => Countries, (country) => country.id, { onDelete: 'CASCADE' })
  @JoinColumn([{ name: 'country_id', referencedColumnName: 'id' }])
    country?: Countries

  @ManyToOne(() => Regions, (region) => region.id, { onDelete: 'CASCADE' })
  @JoinColumn([{ name: 'region_id', referencedColumnName: 'id' }])
    region?: Regions
}
