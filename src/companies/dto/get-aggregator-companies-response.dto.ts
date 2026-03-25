import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

export class AlreadyImportedDataDto {
  @ApiProperty({ description: 'ID of the aggregator where company is already imported' })
    aggregatorId: number | null

  @ApiProperty({ description: 'Name of the already imported company' })
    companyName: string

  @ApiProperty({ description: 'Code of the already imported company' })
    companyCode: string

  @ApiPropertyOptional({ description: 'ID of the mapping for the already imported company' })
    aggregatorCompanyMappingId?: number
}

export class AggregatorCompanyWithAlreadyImportedDataDto {
  @ApiProperty({ example: 1 })
    id: number

  @ApiPropertyOptional({ example: 1 })
    aggregator_id?: number | null

  @ApiProperty({ example: 1 })
    code: string

  @ApiProperty({ example: 'ACME Corp' })
    name: string

  @ApiProperty({
    type: Boolean,
    default: false,
    description: 'Is newly added Company'
  })
    is_new: boolean

  @ApiProperty({
    type: Boolean,
    default: false,
    description: 'Mark companies fetched from the latest cron but not yet confirmed as permanent'
  })
    is_temporary: boolean

  @ApiProperty({
    type: Boolean,
    default: false,
    description: 'To enable or disable selling of a specific company from an aggregator'
  })
    is_selling: boolean

  @ApiProperty({
    type: Number,
    description: 'Status of the aggregator company'
  })
    status: number

  @ApiPropertyOptional()
    aggregator?: any

  @ApiPropertyOptional()
    aggregator_company_mappings?: any[]

  @ApiPropertyOptional()
    created_datetime?: string | Date

  @ApiPropertyOptional()
    created_by?: string | number | null

  @ApiPropertyOptional()
    updated_datetime?: string | Date

  @ApiPropertyOptional()
    updated_by?: string | number | null

  @ApiPropertyOptional({
    description: 'Data about already imported company from another aggregator',
    type: AlreadyImportedDataDto
  })
    already_imported_data?: AlreadyImportedDataDto
}

export class GetAggregatorCompaniesWithAlreadyImportedDataResponseDto {
  @ApiProperty({ type: [AggregatorCompanyWithAlreadyImportedDataDto] })
    companies: AggregatorCompanyWithAlreadyImportedDataDto[]

  @ApiProperty()
    total: number
}
