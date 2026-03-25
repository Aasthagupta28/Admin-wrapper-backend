import { ApiProperty } from '@nestjs/swagger'

export class HardDeleteDto {
  @ApiProperty({
    example: 'company',
    required: true,
    description: 'Name of Table'
  })
    table: string

  @ApiProperty({
    example: 1,
    required: true,
    description: 'Primary Id of entity record which needs to soft delete'
  })
    pk_id: number

  // @ApiPropertyOptional({
  //   example: ['vessels', 'company_offices'],
  //   description: 'Names of related tables to delete records from'
  // })
  //   related_tables?: string[]
}
