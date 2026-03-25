import { ApiProperty } from '@nestjs/swagger'
import { tags } from 'typia'

export class CompanyPhotoCategoryDto {
  @ApiProperty({
    example: 'Company Main Image',
    required: true,
    description: 'Name of the company photo category (unique)'
  })
    name: string & tags.MaxLength<255>
}
