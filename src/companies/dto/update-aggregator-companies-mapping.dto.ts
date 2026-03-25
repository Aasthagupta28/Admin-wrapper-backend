import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

export class UpdateAggregatorCompaniesMapping {
  @ApiPropertyOptional({
    example: 1,
    description: 'Foreign Key from aggregator_company_mapping'
  })
    id?: number | null

  @ApiPropertyOptional({
    example: 1,
    description: 'Primary Key from aggregator_company'
  })
    aggregator_company_id?: number | null

  @ApiProperty({
    example: 1,
    description: 'Primary Key from company'
  })
    company_id: number

  @ApiProperty({
    example: 1,
    description: 'Primary Key from aggregator'
  })
    aggregator_id: number
}
