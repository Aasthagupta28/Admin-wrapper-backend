import { ApiProperty } from '@nestjs/swagger'
import { tags } from 'typia'
import { companyMultiLanguageStatus } from '../enums/companies.enums'

export class CompanyMultiLanguageDto {
  @ApiProperty({
    description: 'Foreign Key from company',
    required: true,
    example: 1
  })
    company_id: number

  @ApiProperty({
    description: 'Foreign Key from language',
    required: true,
    example: 1
  })
    language_id: number

  @ApiProperty({
    example: 'Blue Star Ferries',
    required: true,
    description: 'Company name. Our custom MAPPED Company name so we can avoid duplication.'
  })
    company_name?: (string & tags.MaxLength<255>) | null

  @ApiProperty({
    example: 'This is a test pet policy.',
    description: 'Pet policy in multi language.'
  })
    pet_policy?: string

  @ApiProperty({
    description: 'Webcheckin URL',
    example: 'https://webcheckin.seajets.com/'
  })
    webcheckin_url?: string & tags.Format<'url'>

  @ApiProperty({ description: '0 = Inactive, 1 = Active', example: 1 })
    status?: companyMultiLanguageStatus | null
}
