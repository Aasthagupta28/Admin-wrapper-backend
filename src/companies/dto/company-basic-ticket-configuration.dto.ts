import { ApiProperty } from '@nestjs/swagger'

export class UpdateBasicTicketConfiguration {
  @ApiProperty({
    description: 'Enable optional tickets feature',
    required: false,
    example: true
  })
    optional_tickets?: boolean

  @ApiProperty({
    description: 'Enable periods for optional tickets',
    required: false,
    example: true
  })
    enable_periods?: boolean

  @ApiProperty({
    description: 'Value for last minute booking',
    required: false,
    example: 10
  })
    last_minute_booking_value?: number | null

  @ApiProperty({
    description: 'Unit for last minute booking',
    required: false,
    nullable: true,
    example: 'MINUTES',
    enum: ['MINUTES', 'HOURS', 'DAYS']
  })
    last_minute_booking_unit?: 'MINUTES' | 'HOURS' | 'DAYS' | null

  @ApiProperty({
    description: 'Value for far date booking',
    required: false,
    example: 30
  })
    far_date_booking_value?: number | null

  @ApiProperty({
    description: 'Unit for far date booking',
    required: false,
    nullable: true,
    example: 'DAYS',
    enum: ['MINUTES', 'HOURS', 'DAYS']
  })
    far_date_booking_unit?: 'MINUTES' | 'HOURS' | 'DAYS' | null

  @ApiProperty({
    description: 'Value for close date option',
    required: false,
    example: 5
  })
    close_date_option_value?: number | null

  @ApiProperty({
    description: 'Unit for close date option',
    required: false,
    nullable: true,
    example: 'HOURS',
    enum: ['MINUTES', 'HOURS', 'DAYS']
  })
    close_date_option_unit?: 'MINUTES' | 'HOURS' | 'DAYS' | null

  @ApiProperty({
    description: 'Value for far date option',
    required: false,
    example: 90
  })
    far_date_option_value?: number | null

  @ApiProperty({
    description: 'Unit for far date option',
    required: false,
    example: 'DAYS',
    nullable: true,
    enum: ['MINUTES', 'HOURS', 'DAYS']
  })
    far_date_option_unit?: 'MINUTES' | 'HOURS' | 'DAYS' | null

  @ApiProperty({
    description: 'Value for far date option',
    required: false,
    example: 90
  })
    open_up_until_value?: number | null

  @ApiProperty({
    description: 'Unit for far date option',
    required: false,
    example: 'DAYS',
    nullable: true,
    enum: ['MINUTES', 'HOURS', 'DAYS']
  })
    open_up_until_unit?: 'MINUTES' | 'HOURS' | 'DAYS' | null

  @ApiProperty({
    description: 'Web check-in URL',
    required: false,
    example: 'https://checkin.example.com'
  })
    web_checkin_url?: string | null

  @ApiProperty({
    description: 'Enable thermal ticket printing',
    required: false,
    example: false
  })
    thermal_ticket?: boolean

  @ApiProperty({
    description: 'Enable credit limit for multiple codes',
    required: false,
    example: true
  })
    credit_limit_multiple_codes?: boolean

  @ApiProperty({
    description: 'Credit codes (comma-separated)',
    required: false,
    example: 'CREDIT123,CREDIT456'
  })
    credit_codes?: string | null

  @ApiProperty({
    description: 'Exclude from credit limit display but calculate sales',
    required: false,
    example: false
  })
    exclude_credit_limit_display?: boolean

  @ApiProperty({
    description: 'Direct PDF Voucher',
    required: false,
    example: false
  })
    direct_pdf_voucher?: number | null

  @ApiProperty({
    description: 'Fare Code (Discount)',
    required: false,
    example: false
  })
    fare_code?: boolean

  @ApiProperty({
    description: 'Availability Limit',
    required: false,
    example: false
  })
    availability_limit?: number | null
}
