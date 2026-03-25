import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'
import { softDeleteStatus } from '../../../../shared/enums/common.enums'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'
import { BaseEntity } from '../../../../shared/entities/base-entity'

@Entity({
  name: 'company_photo_categories',
  schema: 'ferry_company',
  comment: 'Store all company photos categories'
})
export class CompanyPhotoCategories extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @Column({
    type: 'varchar',
    length: 255,
    comment: 'Name of the category (unique)'
  })
    name: string

  @ApiPropertyOptional({
    type: Number,
    description: getAllEnumValues(softDeleteStatus)
  })
  @Column({
    type: 'smallint',
    default: softDeleteStatus.Active,
    comment: getAllEnumValues(softDeleteStatus)
  })
    status: number
}
