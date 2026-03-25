import { PartialType } from '@nestjs/mapped-types'
import { CompanyBasicInfoDto } from './company-basic-info.dto'
import { companyBookingAllowed, companyStatus } from '../enums/companies.enums'

export class CompanyPartialDto extends PartialType(CompanyBasicInfoDto) {
  // Status of the company
  status?: companyStatus | null

  // Indicates if company need to show parent vessels in aggregator vessel listing
  is_show_parent_vessel?: boolean | null

  // Indicates if booking is allowed for the company
  booking_allowed?: companyBookingAllowed | null

  // Indicates if selling is disabled for the company
  is_disable_selling?: boolean | null
}
