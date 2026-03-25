import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { PaginationDto } from '../../../utils/dtos/pagination.dto'

export class GetCancellationFlagDto extends PaginationDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Foreign Key from company'
  })
    company_id?: number | null
}

export class CancellationFlagResponseDto {
  @ApiProperty({ example: 1, description: 'Company ID' })
    company_id: number

  @ApiPropertyOptional({ example: 'ABC', description: 'Company code' })
    company_code?: string | null

  @ApiPropertyOptional({ example: 'LEVANTE FERRIES', description: 'Company name' })
    company_name?: string | null

  @ApiPropertyOptional({ example: true, description: 'Allows cancellation without printed tickets' })
    allows_cxl_without_printing_tickets?: boolean | null

  @ApiPropertyOptional({ example: false, description: 'Allows partial cancellation without printed tickets' })
    allows_partial_cxl_without_printing_tickets?: boolean | null

  @ApiPropertyOptional({ example: false, description: 'One-step cancellation flag' })
    cancellation_in_one_step?: boolean | null

  @ApiPropertyOptional({ example: true, description: 'Allows cancellation of converted tickets' })
    can_cancel_converted_tickets?: boolean | null

  @ApiPropertyOptional({ example: false, description: 'Whole cabin cancellation only flag' })
    allows_partial_cxl_whole_cabin?: boolean | null

  @ApiPropertyOptional({ example: false, description: 'No cancellation for offer bookings flag' })
    allows_partial_cxl_offer_tickets?: boolean | null

  @ApiPropertyOptional({ example: false, description: 'Allows cancellation for PDF-only voucher companies' })
    only_direct_pdf_vouchers?: boolean | null
}
