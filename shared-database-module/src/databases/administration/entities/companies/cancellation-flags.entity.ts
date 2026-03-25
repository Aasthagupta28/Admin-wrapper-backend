import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm'
import { ApiProperty } from '@nestjs/swagger'
import { Companies } from '../companies/companies.entity'
import { BaseEntity } from '../../../../shared/entities/base-entity'

@Entity({
  schema: 'ferry_company',
  name: 'cancellation_flags',
  comment: 'Holds cancellation flags for ferry companies'
})
export class CancellationFlags extends BaseEntity {
  @ApiProperty({ example: 1, description: 'Unique cancellation flag ID' })
  @PrimaryGeneratedColumn({ comment: 'Unique cancellation flag ID' })
    id: number

  @ApiProperty({ description: 'Company reference' })
  @Column({ type: 'int', comment: 'Company reference' })
    company_id: number

  @ApiProperty({ description: 'Allows cancellation without printed tickets' })
  @Column({
    type: 'boolean',
    nullable: true,
    comment: 'Allows cancellation without printed tickets'
  })
    allows_cxl_without_printing_tickets?: boolean | null

  @ApiProperty({ description: 'Allows partial cancellation without printed tickets' })
  @Column({
    type: 'boolean',
    nullable: true,
    comment: 'Allows partial cancellation without printed tickets'
  })
    allows_partial_cxl_without_printing_tickets?: boolean | null

  @ApiProperty({ description: 'One-step cancellation' })
  @Column({
    type: 'boolean',
    nullable: true,
    comment: 'One-step cancellation'
  })
    cancellation_in_one_step?: boolean | null

  @ApiProperty({ description: 'Allows cancellation of converted tickets' })
  @Column({
    type: 'boolean',
    nullable: true,
    comment: 'Allows cancellation of converted tickets'
  })
    can_cancel_converted_tickets?: boolean | null

  @ApiProperty({ description: 'Whole cabin cancellation only' })
  @Column({
    type: 'boolean',
    nullable: true,
    comment: 'Whole cabin cancellation only'
  })
    allows_partial_cxl_whole_cabin?: boolean | null

  @ApiProperty({ description: 'No cancellation for offer bookings' })
  @Column({
    type: 'boolean',
    nullable: true,
    comment: 'No cancellation for offer bookings'
  })
    allows_partial_cxl_offer_tickets?: boolean | null

  @ApiProperty({ description: 'Allows cancellation for PDF-only voucher companies' })
  @Column({
    type: 'boolean',
    nullable: true,
    comment: 'Allows cancellation for PDF-only voucher companies'
  })
    only_direct_pdf_vouchers?: boolean | null

  @ManyToOne(() => Companies, (company) => company.cancellation_flags, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'company_id', referencedColumnName: 'id' })
    company?: Companies
}
