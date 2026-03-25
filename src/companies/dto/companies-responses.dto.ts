import { ApiProperty, ApiPropertyOptional, IntersectionType } from '@nestjs/swagger'
import { CompanyBasicInfoDto } from './company-basic-info.dto'
import * as companyEntity from '@entities/administration/companies'
import { tags } from 'typia'
import * as aggregatorEntity from '@entities/administration/aggregators'
import { CompanyContacts } from '@entities/administration/company-contacts/company-contacts.entity'
import { CompanyStamps } from '@entities/administration/company-stamps/company-stamps.entity'
import { ColumnsConfigurationResponse } from '../../utils/dtos/columns-configuration.dto'

export class CompanyResponse extends IntersectionType(CompanyBasicInfoDto, companyEntity.Companies) {}
export class GetCompaniesResponseDto {
  @ApiProperty({ type: () => [CompanyResponse] })
    companies: CompanyResponse[]

  @ApiProperty({ example: 95 })
    total: number

  @ApiProperty({ type: () => ColumnsConfigurationResponse })
    columnsConfiguration: ColumnsConfigurationResponse
}

export class GetCompaniesEssentialInfoResponseDto {
  @ApiProperty({ example: 1 })
    company_id: number

  @ApiProperty({
    example: 'Blue Star Ferries',
    required: true,
    description: 'Company name. Our custom MAPPED Company name so we can avoid duplication.'
  })
    company_name: string & tags.MaxLength<255>

  @ApiProperty({ example: 'BSF', required: true, description: 'Company code.' })
    company_code: string & tags.MinLength<3> & tags.MaxLength<4>

  @ApiProperty({
    type: [companyEntity.CompanyTicketFlags],
    required: true,
    description: 'Company code.'
  })
    company_ticket_flags: companyEntity.CompanyTicketFlags[]
}

export class GetAggregatorCompaniesResponseDto {
  @ApiProperty({ type: () => [companyEntity.AggregatorCompanies] })
    companies: companyEntity.AggregatorCompanies[]

  @ApiProperty({ example: 95 })
    total: number
}

export class GetAggregatorCompaniesEssentialInfo {
  @ApiProperty({ example: 1 })
    id: number

  @ApiProperty({
    example: 'Company Name',
    required: true,
    description: 'Company name.'
  })
    name: string

  @ApiPropertyOptional({
    example: '002',
    description: 'Company code.'
  })
    code?: string | null
}

export class GetAggregatorCompanyMappingResponse {
  companies: { data: companyEntity.Companies[]; total: number }
  aggregatorCompanies: aggregatorEntity.Aggregators[]
}

export class CompanyWithSubContentResponseDto {
  @ApiProperty({
    type: companyEntity.Companies,
    description: 'The company object'
  })
    company: companyEntity.Companies

  @ApiProperty({
    type: [companyEntity.CompanyCommissions],
    example: [[], 0],
    description: 'Array of company commissions and total count'
  })
    company_commissions: [companyEntity.CompanyCommissions[], number]

  @ApiProperty({
    type: [companyEntity.CompanyIncentives],
    example: [[], 0],
    description: 'Array of company incentives and total count'
  })
    company_incentives: [companyEntity.CompanyIncentives[], number]

  @ApiProperty({
    type: [CompanyStamps],
    example: [[], 0],
    description: 'Array of company stamps and total count'
  })
    company_stamps: [CompanyStamps[], number]

  @ApiProperty({
    type: [CompanyContacts],
    example: [[], 0],
    description: 'Array of company contacts and total count'
  })
    company_contacts: [CompanyContacts[], number]
}

export class UpdateSellingFlagDto {
  @ApiProperty({ type: Boolean, description: 'Disable selling for this company (hide in booking workflow, show in customer panel)' })
    is_disable_selling: boolean
}
