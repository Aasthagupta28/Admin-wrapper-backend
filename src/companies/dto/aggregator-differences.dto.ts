import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
// eslint-disable-next-line
// DTO for cron sync request
export class CronSyncAggregatorCompaniesDto {
  @ApiProperty({
    example: 1,
    description: 'ID of the aggregator to sync companies for'
  })
    aggregator_id: number
}

// DTO for aggregator company from API response
export class AggregatorCompanyApiResponseDto {
  @ApiProperty({
    example: true,
    description: 'Whether vehicle availability is enabled'
  })
    vehicleAvailability: boolean

  @ApiProperty({
    example: 'ADR',
    description: 'Company abbreviation/code'
  })
    abbreviation: string

  @ApiProperty({
    example: 'ADRIA',
    description: 'Company name/description'
  })
    description: string

  @ApiPropertyOptional({
    example: 'https://cdn.liknoss.com/openseas/images/companies/logos/adr.jpg',
    description: 'Company logo URL'
  })
    imageUrl?: string
}

// DTO for unkill request
export class UnkillAggregatorCompaniesDto {
  @ApiProperty({
    example: [1, 2, 3],
    description: 'Array of aggregator company Ids to active/unkill'
  })
    aggregator_company_ids: number[]

  @ApiProperty({
    example: [3, 4, 5],
    description: 'Array of temporary aggregator company Ids to delete'
  })
    temp_aggregator_company_ids: number[]
}

// DTO for delete request
export class DeleteAggregatorCompaniesDto {
  @ApiProperty({
    example: [1, 2, 3],
    description: 'Array of aggregator company IDs to delete'
  })
    aggregator_company_ids: number[]
}

// DTO for update differences request
export class UpdateAggregatorCompaniesDifferencesDto {
  @ApiProperty({
    example: 57,
    description: 'Permanent record ID'
  })
    aggregator_company_id: number

  @ApiProperty({
    example: 123,
    description: 'Temporary record ID'
  })
    temp_aggregator_company_id: number
}

// DTO for differences list query
export class GetAggregatorDifferencesDto {
  @ApiProperty({
    example: 1,
    description: 'ID of the aggregator to get differences for'
  })
    aggregator_id: number
}

// DTO for unkill aggregator company item
export class UnkillAggregatorCompanyItemDto {
  @ApiProperty({
    example: 57,
    description: 'Permanent record ID'
  })
    id: number

  @ApiProperty({
    example: 123,
    description: 'Temporary record ID'
  })
    temporary_id: number

  @ApiProperty({
    example: 'ZNT',
    description: 'Company code'
  })
    code: string

  @ApiProperty({
    example: 'ZANTE FERRIES',
    description: 'Company name'
  })
    name: string
}

// DTO for deleted aggregator company item
export class DeletedAggregatorCompanyItemDto {
  @ApiProperty({
    example: 58,
    description: 'Aggregator company ID'
  })
    id: number

  @ApiProperty({
    example: 'OLD',
    description: 'Company code'
  })
    code: string

  @ApiProperty({
    example: 'OLD COMPANY',
    description: 'Company name'
  })
    name: string
}

// DTO for differences aggregator company item
export class DifferencesAggregatorCompanyItemDto {
  @ApiProperty({
    example: 59,
    description: 'Permanent record ID'
  })
    id: number

  @ApiProperty({
    example: 124,
    description: 'Temporary record ID'
  })
    temporary_id: number

  @ApiProperty({
    example: 'NEW',
    description: 'Current company code'
  })
    current_code: string

  @ApiProperty({
    example: 'UPDATED',
    description: 'New company code from API'
  })
    new_code: string

  @ApiProperty({
    example: 'CURRENT NAME',
    description: 'Current company name'
  })
    current_name: string

  @ApiProperty({
    example: 'UPDATED NAME',
    description: 'New company name from API'
  })
    new_name: string
}

// DTO for differences list response
export class AggregatorDifferencesListResponseDto {
  @ApiProperty({
    type: [UnkillAggregatorCompanyItemDto],
    description: 'Companies that can be unkilled'
  })
    unkill_aggregator_companies: UnkillAggregatorCompanyItemDto[]

  @ApiProperty({
    type: [DeletedAggregatorCompanyItemDto],
    description: 'Companies that can be deleted'
  })
    deleted_aggregator_companies: DeletedAggregatorCompanyItemDto[]

  @ApiProperty({
    type: [DifferencesAggregatorCompanyItemDto],
    description: 'Companies with name/code differences'
  })
    differences_aggregator_companies: DifferencesAggregatorCompanyItemDto[]
}

// DTO for updating aggregator company
export class UpdateAggregatorCompanyDto {
  @ApiProperty({
    example: 'NEW_CODE',
    description: 'New code for the aggregator company'
  })
    code: string

  @ApiProperty({
    example: 'NEW COMPANY NAME',
    description: 'New name for the aggregator company'
  })
    name: string
}

// DTO for individual aggregator company selling status update
export class AggregatorCompanySellingStatusItemDto {
  @ApiProperty({
    example: 1,
    description: 'Aggregator company ID'
  })
    id: number

  @ApiProperty({
    example: true,
    description: 'Selling status flag'
  })
  is_selling: boolean // eslint-disable-line
}

// DTO for updating aggregator company selling status
export class UpdateAggregatorCompanySellingStatusDto {
  @ApiProperty({
    type: [AggregatorCompanySellingStatusItemDto],
    description: 'Array of aggregator company IDs with their selling status'
  })
    companies: AggregatorCompanySellingStatusItemDto[]
}
