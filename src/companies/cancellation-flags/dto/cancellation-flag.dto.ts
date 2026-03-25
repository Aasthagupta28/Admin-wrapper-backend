import { ApiProperty } from '@nestjs/swagger'
export class CancellationFlagDto {
  @ApiProperty({ example: true, description: 'Allows cancellation without printed tickets' })
    allows_cxl_without_printing_tickets?: boolean | null

  @ApiProperty({ example: false, description: 'Allows partial cancellation without printed tickets' })
    allows_partial_cxl_without_printing_tickets?: boolean | null

  @ApiProperty({ example: true, description: 'One-step cancellation' })
    cancellation_in_one_step?: boolean | null

  @ApiProperty({ example: false, description: 'Allows cancellation of converted tickets' })
    can_cancel_converted_tickets?: boolean | null

  @ApiProperty({ example: true, description: 'Whole cabin cancellation only' })
    allows_partial_cxl_whole_cabin?: boolean | null

  @ApiProperty({ example: false, description: 'No cancellation for offer bookings' })
    allows_partial_cxl_offer_tickets?: boolean | null

  @ApiProperty({ example: true, description: 'Allows cancellation for PDF-only voucher companies' })
    only_direct_pdf_vouchers?: boolean | null
}
