import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

export class CompanyMarineTrafficDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Primary Key from company marine traffic'
  })
    company_marine_traffic_id?: number | null

  @ApiProperty({ example: 1, description: 'Foreign Key from company' })
    company_id: number

  @ApiProperty({
    example: '123456789',
    description: 'Marine traffic id or URL from provider'
  })
    marine_traffic_id: string

  @ApiPropertyOptional({
    example: '987654321',
    description: 'Company finder id from provider'
  })
    company_finder_id?: string | null

  @ApiPropertyOptional({
    example: '123456',
    description: 'Company "my ship tracking" id from provider'
  })
    myship_tracking_id?: string | null

  @ApiPropertyOptional({
    example: 'https://example.com/live-tracking',
    description: 'Company live tracking id from provider'
  })
    live_tracking_map_url?: null | string
}
