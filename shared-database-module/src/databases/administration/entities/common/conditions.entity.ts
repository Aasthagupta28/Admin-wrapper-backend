import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'
import { softDeleteStatus } from '../../../../shared/enums/common.enums'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'
import { BaseEntity } from '../../../../shared/entities/base-entity'

@Entity({
  name: 'conditions',
  schema: 'common',
  comment: 'Store all the types of Conditions'
})
export class Conditions extends BaseEntity {
  @ApiProperty({ example: 1, description: 'Unique identification of the table. Primary Key, Auto Increment.' })
  @PrimaryGeneratedColumn('increment')
    id: number

  @ApiProperty({ example: 'Basic Conditions', description: 'Unique Name for the Condition' })
  @Column({ type: 'varchar', length: 255, unique: true })
    name: string

  @ApiProperty({ example: '>', description: 'Sign for the condition (e.g., >, <, =).' })
  @Column({ type: 'char', length: 1, nullable: true, comment: 'Sign for the condition (e.g., >, <, =).' })
    sign?: string | null

  @ApiPropertyOptional({
    type: Number,
    description: getAllEnumValues(softDeleteStatus)
  })
  @Column({
    type: 'smallint',
    default: softDeleteStatus.Active,
    comment: '0 = Inactive, 1 = Active. Current status of the record'
  })
    status: number
}
