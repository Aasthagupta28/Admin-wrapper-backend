import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { AggregatorErrorCodes } from './aggregator-error-codes.entity'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { ErrorCodes } from './error-codes.entity'

@Entity({
  name: 'aggregator_error_code_mappings',
  schema: 'ferry_error_code',
  comment: 'Store all our error codes'
})
export class AggregatorErrorCodeMappings extends BaseEntity {
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({
    type: 'int',
    nullable: true,
    comment: 'Foreign Key from error_codes'
  })
    error_code_id?: number | null

  @Index()
  @Column({
    type: 'int',
    nullable: true,
    comment: 'Foreign Key from aggregator_error_codes'
  })
    aggregator_error_code_id?: number | null

  @ManyToOne(() => AggregatorErrorCodes, (aggregatorErrorCodes) => aggregatorErrorCodes.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'aggregator_error_code_id', referencedColumnName: 'id' })
    aggregator_error_code?: AggregatorErrorCodes

  @ManyToOne(() => ErrorCodes, (errorCodes) => errorCodes.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'error_code_id', referencedColumnName: 'id' })
    error_code?: ErrorCodes
}
