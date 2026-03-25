import { ApiPropertyOptional } from '@nestjs/swagger'
import { Column, Entity, Index, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { softDeleteStatus } from '../../../../shared/enums/common.enums'
import { BaseEntity } from '../../../../shared/entities/base-entity'

@Entity({
  name: 'countries',
  schema: 'common',
  comment: 'Store all the countries of the world in English language'
})
export class Countries extends BaseEntity {
  @PrimaryGeneratedColumn()
    id: number

  @Column({
    type: 'varchar',
    length: 255,
    comment: 'Name of the country in English'
  })
    name: string

  @Column({
    type: 'varchar',
    length: 20,
    nullable: true,
    comment: 'Country ISO2 code'
  })
    iso2?: string | null

  @Column({
    type: 'varchar',
    length: 20,
    nullable: true,
    comment: 'Country ISO3 code'
  })
    iso3?: string | null

  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
    comment: 'Country phone code'
  })
    phone_code?: string | null

  @Column({
    type: 'varchar',
    nullable: true,
    comment: 'Timezone offset or timezone identifier for a country, e.g., "UTC+3", "Europe/London"'
  })
    offset?: string | null

  @Column({
    type: 'smallint',
    default: softDeleteStatus.Active,
    comment: '0 = Inactive, 1 = Active'
  })
    status: number

  @Index()
  @ApiPropertyOptional({ description: 'Foreign Key from continents', example: 1 })
  @Column({ type: 'integer', nullable: true, comment: 'Foreign Key from continents' })
    continent_id?: number | null
}
