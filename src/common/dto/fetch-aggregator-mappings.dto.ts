import { ApiPropertyOptional } from '@nestjs/swagger'

export class FetchAggregatorMappingsDto {
  @ApiPropertyOptional({
    example: ['Liknos'],
    isArray: true,
    description: 'Name of aggregators'
  })
    aggregator_names: Array<string>
}
