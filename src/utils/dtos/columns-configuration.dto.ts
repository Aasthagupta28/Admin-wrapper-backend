import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

export class Columns {
  @ApiProperty({ description: 'Actual column name in the table, i.e. "aggregator_code"', example: 'aggregator_code' })
    actual_column_name?: string | null

  @ApiProperty({ type: 'boolean', description: 'The visibility status of the column (true = visible, false = hidden)', example: true })
    is_visible: boolean

  @ApiPropertyOptional({ type: 'string', nullable: true, description: 'The visibility status of the column (true = visible, false = hidden)', example: 'company' })
    reference?: string | null
}

export class ColumnsConfigurationResponse {
  @ApiProperty({ type: 'string', example: 'companies', description: 'Module Name (Unique)' })
    module_name: string

  @ApiProperty({ type: 'number', example: 1, description: 'The ID of the module being configured, referencing the common.modules table' })
    module_id: number

  @ApiProperty({ type: [Columns], description: 'An array of column visibility settings for the specified module.' })
    columns: Columns[]
}
