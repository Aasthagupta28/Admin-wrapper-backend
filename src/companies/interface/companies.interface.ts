import * as companyEntity from '@entities/administration/companies'
import { CompanyStamps } from '@entities/administration/company-stamps/company-stamps.entity'
/* eslint-disable */
export interface CompanyResponse extends companyEntity.Companies {
  percentage?: number | null
  percentage_info?: {
    company_data: string
    company_contacts: string
    company_stamps: string
    company_marine_traffic_info: string
    // company_web_checkin_info: string
    company_commission: string
    // company_cancellation_amendment_flags: string
  } | null
}
export interface CompanyWithSubContentResponse {
  company: companyEntity.Companies
  company_commissions: [companyEntity.CompanyCommissions[], number]
  company_incentives: [companyEntity.CompanyIncentives[], number]
  company_stamps: [CompanyStamps[], number]
  company_contacts: [companyEntity.CompanyContacts[], number]
  company_marine_traffic_details: companyEntity.CompanyMarineTrafficDetails | null
}

export interface LiknosApiCompanies {
  vehicleAvailability: boolean
  abbreviation: string
  description: string
  imageUrl?: string | null
}
/* eslint-enable */
