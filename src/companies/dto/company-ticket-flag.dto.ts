import { ApiProperty } from '@nestjs/swagger'
import { companyTicketFlagValues } from '../enums/companies.enums'
import * as companyEntity from '@entities/administration/companies'

export class CompanyTicketFlagDto {
  @ApiProperty({
    description: 'Foreign Key from company',
    required: true,
    example: 1
  })
    company_id: number

  @ApiProperty({
    description: 'Foreign Key from Ticket Flag',
    required: true,
    example: 1
  })
    ticket_flag_id: number

  @ApiProperty({ description: '0 = No, 1 = Yes', example: 1 })
    value?: companyTicketFlagValues | null
}

export class UpdateCompanyTicketFlagDto {
  @ApiProperty({ description: '0 = No, 1 = Yes', example: 1 })
    value?: companyTicketFlagValues | null
}

export class UpdateCompanyTicketFlagsDto {
  @ApiProperty({
    description: 'Company ticket flag Id to be updated',
    required: true,
    example: 1
  })
    company_ticket_flag_id: companyEntity.CompanyTicketFlags['id']

  @ApiProperty({ description: '0 = No, 1 = Yes', example: 1 })
    value?: companyTicketFlagValues | null
}
