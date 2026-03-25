import { ApiProperty } from '@nestjs/swagger'
import { tags } from 'typia'
import { companyWebCheckInEticketsStatus } from '../enums/companies.enums'

export class CompanyWebCheckInDto {
  @ApiProperty({
    description: 'Foreign Key from company',
    required: true,
    example: 1
  })
    company_id: number

  @ApiProperty({ description: 'Has E-Tickets. 0 = No, 1 = Yes', example: 1 })
    has_etickets?: companyWebCheckInEticketsStatus | null

  @ApiProperty({
    description: 'Webcheckin URL',
    example: 'https://webcheckin.seajets.com/'
  })
    webcheckin_url?: (string & tags.Format<'url'>) | null

  @ApiProperty({
    description: 'Webcheckin enable hours before the travel date',
    example: 7
  })
    webcheckin_enable_hours?: (number & tags.Maximum<65535>) | null
}
