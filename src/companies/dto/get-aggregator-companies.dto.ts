import { ApiPropertyOptional } from '@nestjs/swagger'
import { PaginationDto } from '../../utils/dtos/pagination.dto'

export class GetAggregatorCompaniesDto extends PaginationDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Foreign Key from company'
  })
    company_id?: number | null

  @ApiPropertyOptional({
    example: 1,
    description: 'Primary Key from aggregator'
  })
    aggregator_id?: number | null

  @ApiPropertyOptional({
    example: 1,
    description: 'Primary Key from aggregator company'
  })
    aggregator_company_id?: number | null
}
