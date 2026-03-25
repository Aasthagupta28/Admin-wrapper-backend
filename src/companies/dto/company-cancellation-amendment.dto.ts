import { ApiProperty } from '@nestjs/swagger'
import {
  companyBookingWithoutPassengers,
  companyCancelInOneStep,
  companyHasOpenTicketPrinted,
  companyHasOpenTickets,
  companyHasPartialOpenTickets,
  companyHasPartialPtaCancellations,
  companyHasPtaCancellations,
  companyOpenTicketOnlyOnce
} from '../enums/companies.enums'

export class CompanyCancellationAmendmentFlagsDto {
  @ApiProperty({
    description: 'To determine whether a company has a cancel booking in one steps or not , 0 = No, 1 = Yes',
    example: 1
  })
    cancel_in_one_steps?: companyCancelInOneStep | null

  @ApiProperty({
    description: 'To determine whether a company has a cancel booking in one steps or not , 0 = No, 1 = Yes',
    example: 1
  })
    has_pta_cancellations?: companyHasPtaCancellations | null

  @ApiProperty({
    description: 'To determine whether a company has a cancel booking in one steps or not , 0 = No, 1 = Yes',
    example: 1
  })
    has_partial_pta_cancellations?: companyHasPartialPtaCancellations | null

  @ApiProperty({
    description: 'To determine whether a company has a cancel booking in one steps or not , 0 = No, 1 = Yes',
    example: 1
  })
    has_open_tickets?: companyHasOpenTickets | null

  @ApiProperty({
    description: 'To determine whether a company has a cancel booking in one steps or not , 0 = No, 1 = Yes',
    example: 1
  })
    has_partial_open_tickets?: companyHasPartialOpenTickets | null

  @ApiProperty({
    description: 'To determine whether a company has a cancel booking in one steps or not , 0 = No, 1 = Yes',
    example: 1
  })
    has_open_ticket_printed?: companyHasOpenTicketPrinted | null

  @ApiProperty({
    description: 'To determine whether a company has a cancel booking in one steps or not , 0 = No, 1 = Yes',
    example: 1
  })
    booking_without_passengers?: companyBookingWithoutPassengers | null

  @ApiProperty({
    description: 'To determine whether a company has a cancel booking in one steps or not , 0 = No, 1 = Yes',
    example: 1
  })
    open_ticket_only_once?: companyOpenTicketOnlyOnce | null
}
