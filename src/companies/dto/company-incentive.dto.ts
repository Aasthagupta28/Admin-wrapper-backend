import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { PaginationDto } from 'src/utils/dtos/pagination.dto'

export class CompanyIncentiveDto {
  @ApiProperty({
    example: 1,
    description: 'The ID of the company associated with this incentive'
  })
    company_id: number

  @ApiProperty({
    example: 1,
    description: 'The ID of the aggregator associated with this incentive'
  })
    aggregator_id: number

  @ApiProperty({
    example: 2024,
    description: 'The specific year for this incentive'
  })
    year: number

  @ApiProperty({
    example: 'Gold',
    description: 'The tier level for this incentive'
  })
    tier: string

  @ApiProperty({
    example: 100000.0,
    description: 'Minimum amount of sales required for this tier in Euros'
  })
    min_sales: number

  @ApiProperty({
    example: 0.05,
    description: 'Incentive rate as a decimal percentage (e.g., 0.05 = 5%)'
  })
    incentive_rate: number

  @ApiProperty({
    example: 0.85,
    description: 'Percentage of the sales target achieved for this incentive'
  })
    target_status: number
}

export class UpdateCompanyIncentiveDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'The ID of the company associated with this incentive'
  })
    company_id?: number

  @ApiPropertyOptional({
    example: 1,
    description: 'The ID of the aggregator associated with this incentive'
  })
    aggregator_id?: number

  @ApiPropertyOptional({
    example: 2024,
    description: 'The specific year for this incentive'
  })
    year?: number

  @ApiPropertyOptional({
    example: 'Gold',
    description: 'The tier level for this incentive'
  })
    tier?: string

  @ApiPropertyOptional({
    example: 100000.0,
    description: 'Minimum amount of sales required for this tier in Euros'
  })
    min_sales?: number

  @ApiPropertyOptional({
    example: 0.05,
    description: 'Incentive rate as a decimal percentage (e.g., 0.05 = 5%)'
  })
    incentive_rate?: number

  @ApiPropertyOptional({
    example: 0.85,
    description: 'Percentage of the sales target achieved for this incentive'
  })
    target_status?: number
}

export class IncentiveListQueryDto extends PaginationDto {
  @ApiPropertyOptional({
    example: 2024,
    description: 'Filter incentives by year',
    required: false,
    nullable: true,
    type: Number
  })
    year?: number

  @ApiPropertyOptional({
    example: 1,
    description: 'Filter incentives by aggregator_id',
    required: false,
    nullable: true,
    type: Number
  })
    aggregator_id?: number
}

export class IncentiveListResponseDto {
  @ApiProperty({ type: [CompanyIncentiveDto] })
    data: CompanyIncentiveDto[]

  @ApiProperty({ example: 10 })
    total: number

  @ApiProperty({ example: 1 })
    page: number

  @ApiProperty({ example: 10 })
    limit: number
}
