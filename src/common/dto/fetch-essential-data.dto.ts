import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
export class FetchEssentialDataDto {
  @ApiProperty({
    example: 'accommodations',
    required: true,
    description: 'Name of Table'
  })
    table: string

  @ApiPropertyOptional({
    example: ['id', 'name', 'company.id', 'company.name'],
    description: 'Names of Columns'
  })
    columns?: Array<string> | null

  @ApiPropertyOptional({
    example: {
      status: 0,
      // eslint-disable-next-line
      'company.code': 'SJT',
    },
    description: 'Names of Columns'
  })
    conditions?: Record<string, any> | Record<string, any>[]

  @ApiPropertyOptional({
    example: ['company'],
    description: 'Names of Relation tables'
  })
    relations?: string[] | [] | null

  @ApiPropertyOptional({
    example: 'desc',
    nullable: true,
    enum: ['ASC', 'DESC', 'asc', 'desc']
  })
    sort_type?: string | null

  @ApiPropertyOptional({
    example: 'id',
    nullable: true,
    type: String
  })
    sort_column?: string | null

  @ApiPropertyOptional({
    example: 1,
    nullable: true
  })
    page?: number | null

  @ApiPropertyOptional({
    example: 10,
    nullable: true
  })
    limit?: number | null
}
