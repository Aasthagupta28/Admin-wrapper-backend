import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { Aggregators } from '../aggregators'
import { AggregatorErrorCodeMappings } from './aggregator-error-code-mappings.entity'
import { BaseEntity } from '../../../../shared/entities/base-entity'

@Entity({
  name: 'aggregator_error_codes',
  schema: 'ferry_error_code',
  comment: 'Store all our error codes'
})
export class AggregatorErrorCodes extends BaseEntity {
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({
    type: 'int',
    nullable: true,
    comment: 'Foreign Key from aggregators'
  })
    aggregator_id?: number | null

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

  // AGGREGATOR
  @ManyToOne(() => Aggregators, (aggregator) => aggregator.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'aggregator_id', referencedColumnName: 'id' }])
    aggregator?: Aggregators

  // AGGREGATOR ERROR CODE MAPPING
  @OneToMany(() => AggregatorErrorCodeMappings, (aggregatorErrorCodeMapping) => aggregatorErrorCodeMapping.aggregator_error_code)
    aggregator_error_code_mappings?: AggregatorErrorCodeMappings[]
}
