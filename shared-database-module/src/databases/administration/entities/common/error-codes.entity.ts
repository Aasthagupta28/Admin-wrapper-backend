import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { AggregatorErrorCodeMappings } from './aggregator-error-code-mappings.entity'
import { BaseEntity } from '../../../../shared/entities/base-entity'

@Entity({
  name: 'error_codes',
  schema: 'ferry_error_code',
  comment: 'Store all our error codes'
})
export class ErrorCodes extends BaseEntity {
  @PrimaryGeneratedColumn()
    id: number

  @Column({
    type: 'varchar',
    length: 20,
    comment: 'Error code'
  })
    code: string

  @Column({
    type: 'varchar',
    length: 255,
    comment: 'Description of Error code'
  })
    description: string

  // AGGREGATOR ERROR CODE MAPPING
  @OneToMany(() => AggregatorErrorCodeMappings, (aggregatorErrorCodeMapping) => aggregatorErrorCodeMapping.error_code)
    aggregator_error_code_mappings?: AggregatorErrorCodeMappings[]
}
