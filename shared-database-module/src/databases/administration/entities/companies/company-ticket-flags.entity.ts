import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { softDeleteStatus } from '../../../../shared/enums/common.enums'
import { companyTicketFlagValues } from '../../../../shared/enums/companies.enums'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { TicketFlags } from '../ticket-flags/ticket-flags.entity'
import { Companies } from './companies.entity'
import { BaseEntity } from '../../../../shared/entities/base-entity'

@Entity({
  name: 'company_ticket_flags',
  schema: 'ferry_company',
  comment: 'Store all the Ticket Flags and Companies relational (Many-to-Many) data'
})
export class CompanyTicketFlags extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @ApiProperty({
    type: Number,
    description: getAllEnumValues(companyTicketFlagValues)
  })
  @Column({
    type: 'smallint',
    default: null,
    comment: getAllEnumValues(companyTicketFlagValues)
  })
    value: number | null

  @Index()
  @Column({
    type: 'integer',
    comment: 'Foreign Key from companies'
  })
    company_id: number

  @Index()
  @Column({
    type: 'integer',
    comment: 'Foreign Key from ticket flags'
  })
    ticket_flag_id: number

  @ApiPropertyOptional()
  @Column({
    type: 'smallint',
    default: softDeleteStatus.Active,
    comment: '0 = Inactive, 1 = Active. status of the record'
  })
    status?: number | null

  // AGGREGATOR COMPANIES
  @ManyToOne(() => Companies, (company) => company.id)
  @JoinColumn([
    {
      name: 'company_id',
      referencedColumnName: 'id'
    }
  ])
    company?: Companies

  // AGGREGATOR COMPANIES
  @ManyToOne(() => TicketFlags, (ticketFlag) => ticketFlag.id)
  @JoinColumn([
    {
      name: 'ticket_flag_id',
      referencedColumnName: 'id'
    }
  ])
    ticket_flag?: TicketFlags
}
