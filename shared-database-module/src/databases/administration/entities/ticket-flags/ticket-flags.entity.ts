import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'
import { softDeleteStatus } from '../../../../shared/enums/common.enums'
import { ticketFlagsEnum } from '../../../../shared/enums/ticket-flags.enum'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'
import { BaseEntity } from '../../../../shared/entities/base-entity'

@Entity({
  name: 'ticket_flags',
  schema: 'ferry_booking',
  comment: 'Store all the Ticket Flags'
})
export class TicketFlags extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @ApiProperty({ example: ' Example name' })
  @Column({ type: 'varchar', length: 255, comment: 'Name of the ticket flag' })
    name: string

  @ApiProperty({ example: ticketFlagsEnum.CancellationAndAmendment, enum: ticketFlagsEnum })
  @Column({
    type: 'varchar',
    default: ticketFlagsEnum.CancellationAndAmendment,
    comment: getAllEnumValues(ticketFlagsEnum)
  })
    type: string

  @ApiPropertyOptional()
  @Column({
    type: 'smallint',
    default: softDeleteStatus.Active,
    comment: '0 = Inactive, 1 = Active. status of the record'
  })
    status?: number | null
}
