import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { tags } from 'typia'
import { Columns } from './columns-configuration.dto'

export class PaginationDto {
  @ApiProperty({
    example: 1,
    required: true
  })
    page: number & tags.Minimum<1>

  @ApiProperty({
    example: 10,
    required: true
  })
    limit: number & tags.Minimum<1>

  @ApiPropertyOptional({
    example: 'desc',
    required: false,
    nullable: true,
    enum: ['ASC', 'DESC', 'asc', 'desc']
  })
    sort_type?: string | null

  @ApiPropertyOptional({
    example: 'id',
    required: false,
    nullable: true,
    type: String
  })
    sort_column?: string | null
}

export class PaginationResponseDto {
  @ApiProperty({
    required: true
  })
    data: any

  @ApiProperty({
    example: 10,
    required: true
  })
    total: number
}

export class PaginationWithColumnsConfigurationsResponseDto extends PaginationResponseDto {
  @ApiProperty({
    required: true
  })
    columns: Columns[]
}
