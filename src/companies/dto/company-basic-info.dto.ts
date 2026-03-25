import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { tags } from 'typia'
import {
  companyAvailabilityLimit,
  companyDirectContract,
  companyDirectPdfVoucher,
  companyFareCode,
  companyOpenTickets,
  companyPtaCancellationAccepted
} from '../enums/companies.enums'
import { UpdateCompanyTicketFlagsDto } from './company-ticket-flag.dto'

export class CompanyBasicInfoDto {
  @ApiProperty({
    example: 'Blue Star Ferries',
    required: true,
    description: 'Company name. Our custom MAPPED Company name so we can avoid duplication.'
  })
    name: string & tags.MaxLength<255>

  @ApiPropertyOptional({
    example: 'Blue Star Ferries Local Name',
    required: false,
    description: 'Company name (Local).'
  })
    name_local?: (string & tags.MaxLength<255>) | null

  @ApiProperty({ example: 'BSF', required: true, description: 'Company code.' })
    code: string & tags.MinLength<3> & tags.MaxLength<4>

  @ApiPropertyOptional({
    example: 'https://test.aws-s3.com/1008008/ferry.jpg',
    description: 'URL to the company logo.'
  })
    logo?: (string & tags.Format<'url'>) | null

  @ApiPropertyOptional({
    example: 'This is a test note.',
    description: 'Notes written by the admin.'
  })
    notes?: string | null

  @ApiPropertyOptional({
    example: 2,
    description: 'ID of the country where the company is located.'
  })
    country_id?: number | null

  @ApiPropertyOptional({
    example: 'Test',
    description: 'Name of the city where the company is located.'
  })
    city_name?: string | null

  @ApiPropertyOptional({
    example: 'This is a test address.',
    description: 'Address of the company.'
  })
    address?: string | null

  @ApiProperty({
    example: '104 31',
    description: 'Postal code of the company.'
  })
    postal_code?: (string & tags.MaxLength<50>) | null

  @ApiProperty({ example: 'ATC', description: 'Agency code of the company.' })
    agency_code?: (string & tags.MaxLength<50>) | null

  @ApiProperty({
    example: 'Blue Star Ferries Test',
    description: 'Web name of the company.'
  })
    web_name?: (string & tags.MaxLength<255>) | null

  @ApiProperty({
    example: 'Blue Star Ferries Test',
    description: 'Web page of the company.'
  })
    web_page?: (string & tags.MaxLength<255>) | null

  @ApiProperty({
    example: 'test fleet id',
    description: 'Fleet ID given by the company.'
  })
    fleet_id?: (string & tags.MaxLength<255>) | null

  @ApiProperty({
    example: 1,
    description: 'Indicates whether the company has open tickets or not.'
  })
    has_open_tickets?: companyOpenTickets | null

  @ApiProperty({
    example: 1,
    description: 'Indicates whether the company accepts PTA cancellations or not.'
  })
    has_pta_cancellations?: companyPtaCancellationAccepted | null

  @ApiProperty({
    example: 1,
    description: 'Indicates whether the company has a direct contract or not.'
  })
    has_direct_contract?: companyDirectContract | null

  @ApiProperty({
    example: 1,
    description: 'Indicates whether the company has a fare code or not.'
  })
    has_fare_code?: companyFareCode | null

  @ApiProperty({
    example: 1,
    description: 'Indicates whether the company provides direct PDF vouchers or not.'
  })
    direct_pdf_voucher?: companyDirectPdfVoucher | null

  @ApiProperty({
    example: 1,
    description: 'Indicates whether the company has an availability limit or not.'
  })
    availability_limit?: companyAvailabilityLimit | null

  @ApiProperty({
    description: 'Array of Company Ticket Flags',
    type: [UpdateCompanyTicketFlagsDto],
    example: [{ company_ticket_flag_id: 1, value: 1 }],
    required: false,
    isArray: true
  })
    company_ticket_flags?: UpdateCompanyTicketFlagsDto[] | null

  @ApiPropertyOptional({
    example: true,
    description: 'Indicates whether the company is under the Liknoss umbrella.'
  })
    liknoss_umbrella?: boolean | null
}

export class UpdateLiknossUmbrellaDto {
  @ApiProperty({
    example: true,
    description: 'Enable or disable the liknoss_umbrella flag for the company.'
  })
    liknoss_umbrella: boolean
}
