import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { softDeleteStatus } from '../enums/common.enums'

export class SoftDeleteDto {
  @ApiProperty({
    example: 'company',
    required: true,
    description: 'Name of Table'
  })
    table: string

  @ApiProperty({
    example: 1,
    required: true,
    description: 'Primary Id of entity record which needs to soft delete'
  })
    pk_id: number

  @ApiProperty({
    example: softDeleteStatus.Inactive,
    required: true,
    description: 'Status of soft delete'
  })
    status: softDeleteStatus

  @ApiPropertyOptional({
    example: 'status',
    description: 'Primary Id column name. By default it will be "{table}_id"'
  })
    status_column?: string | null
}
