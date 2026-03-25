import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'
import { softDeleteStatus } from '../../../../shared/enums/common.enums'
import { BaseEntity } from '../../../../shared/entities/base-entity'

@Entity({
  name: 'continents',
  schema: 'common',
  comment: 'Store all the continents'
})
export class Continents extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @ApiPropertyOptional({
    example: 'Asia',
    description: 'The unique name of the continent',
    required: false
  })
  @Column({ type: 'varchar', length: 255, comment: 'Name of the continents in English' })
    name: string

  @ApiProperty({ description: '0 = Inactive, 1 = Active', example: 1 })
  @Column({ type: 'smallint', default: softDeleteStatus.Active, comment: '0 = Inactive, 1 = Active' })
    status: softDeleteStatus
}
