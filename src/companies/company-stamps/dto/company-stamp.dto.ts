import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { tags } from 'typia'
import { companyStampStatus } from '../../enums/companies.enums'

export class CompanyStampDto {
  @ApiProperty({
    description: 'Foreign Key from company',
    required: true,
    example: 1
  })
    company_id: number

  @ApiPropertyOptional({
    description: 'Foreign Key from aggregator',
    required: false,
    example: 1
  })
    aggregator_id?: number | null

  @ApiProperty({ description: 'Name of the branch', example: 'Test' })
    branch_name?: (string & tags.MaxLength<255>) | null

  @ApiProperty({
    description: 'Stamp service type information',
    example: 'Test'
  })
    service_type?: (string & tags.MaxLength<255>) | null

  @ApiProperty({ description: 'Stamp activity information', example: 'Test' })
    activity?: (string & tags.MaxLength<255>) | null

  @ApiProperty({
    description: 'Address of the stamp information',
    example: 'Test'
  })
    address?: string | null

  @ApiProperty({
    description: 'Region of the stamp information',
    example: 'Test'
  })
    region?: (string & tags.MaxLength<255>) | null

  @ApiProperty({ description: 'Foreign Key from countries', example: 1 })
    country_id?: number | null

  @ApiProperty({ description: 'Postal code', example: '380 68' })
    postal_code?: (string & tags.MaxLength<50>) | null

  @ApiProperty({ description: 'VAT number', example: 'Test123' })
    vat_number?: (string & tags.MaxLength<255>) | null | null

  @ApiProperty({ description: 'Registration number', example: 'Test123' })
    registration_number?: (string & tags.MaxLength<255>) | null

  @ApiProperty({ description: '0 = Inactive, 1 = Active', example: 1 })
    status?: companyStampStatus | null
}
