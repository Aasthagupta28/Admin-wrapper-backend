import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

export class ImportAggregatorCompanies {
  @ApiPropertyOptional({
    example: 1,
    description: 'Primary Key from company'
  })
    company_id?: number | null

  @ApiProperty({
    example: 1,
    description: 'Primary Key from aggregator'
  })
    aggregator_id: number

  @ApiProperty({
    example: [1, 2, 3],
    description: 'Selected Aggregator Companies to be imported'
  })
    selected_aggregator_company_ids: number[]

  @ApiProperty({
    example: true,
    description: 'Is map all companies of aggregator'
  })
    is_select_all: boolean
}
