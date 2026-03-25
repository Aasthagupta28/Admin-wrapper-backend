import { ApiPropertyOptional } from '@nestjs/swagger'

export class CompanyCommissionDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Primary Id of the company commission'
  })
    id?: number

  @ApiPropertyOptional({
    example: 1,
    description: 'Id of the company (Foreign Key)'
  })
    company_id: number

  @ApiPropertyOptional({
    example: 1,
    description: 'Id of the aggregator (Foreign Key)'
  })
    aggregator_id: number

  @ApiPropertyOptional({
    example: 0.5,
    description: 'Company percentage'
  })
    commission_percentage: number | string

  @ApiPropertyOptional({
    example: 0,
    description: 'Aggregator selection per company? 0 = No, 1 = Yes',
    default: 0
  })
    aggregator_selection_per_company?: number
}
