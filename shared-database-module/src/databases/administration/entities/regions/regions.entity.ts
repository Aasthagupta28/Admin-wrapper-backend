import { ApiProperty } from '@nestjs/swagger'
import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm'
import { softDeleteStatus } from '../../../../shared/enums/common.enums'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'
import { BaseEntity } from '../../../../shared/entities/base-entity'

@Entity({ name: 'regions', schema: 'common', comment: 'Store all the regions' })
export class Regions extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @ApiProperty({ description: 'Foreign Key from countries', example: 1 })
  @Column({ type: 'integer', nullable: true, comment: 'Foreign Key from country' })
    country_id: number | null

  @ApiProperty({ example: 'Asia', description: 'The unique name of the region' })
  @Column({ type: 'varchar', length: 255, comment: 'Name of the region in English' })
    name: string

  @ApiProperty({ description: '0 = Inactive, 1 = Active', example: 1 })
  @Column({ type: 'smallint', default: softDeleteStatus.Active, comment: getAllEnumValues(softDeleteStatus) })
    status: softDeleteStatus
}
