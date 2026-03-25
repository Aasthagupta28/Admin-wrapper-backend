import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Index } from 'typeorm'
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { AggregatorCompanyMappings } from '../companies'
import { AggregatorCredentials } from './aggregator-credentials.entity'

@Entity({
  name: 'aggregator_company_credential_mappings',
  schema: 'ferry_aggregator',
  comment: 'Store all the aggregators companies credentials.'
})
export class AggregatorCompanyCredentialMappings {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({ type: 'int', nullable: true, comment: 'Foreign Key from aggregator_credentials' })
    aggregator_credential_id?: number | null

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({ type: 'int', nullable: true, comment: 'Foreign Key from aggregator_company_mappings' })
    aggregator_company_mapping_id?: number | null

  @ManyToOne(() => AggregatorCredentials, (aggregatorCredential) => aggregatorCredential.id)
  @JoinColumn([{ name: 'aggregator_credential_id', referencedColumnName: 'id' }])
    aggregator_credential?: AggregatorCredentials | null

  @ManyToOne(() => AggregatorCompanyMappings, (aggregatorCompanyMapping) => aggregatorCompanyMapping.id, { onDelete: 'CASCADE' })
  @JoinColumn([{ name: 'aggregator_company_mapping_id', referencedColumnName: 'id' }])
    aggregator_company_mapping?: AggregatorCompanyMappings | null
}
