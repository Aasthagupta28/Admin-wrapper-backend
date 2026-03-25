import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from 'typeorm'
import { softDeleteStatus } from '../../../../shared/enums/common.enums'
import { ENTITY_TRANSFORMER } from '../../../../shared/functions/entity.helper'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { CompanyContacts } from '../company-contacts/company-contacts.entity'
import { CompanyStamps } from '../company-stamps/company-stamps.entity'
import { AggregatorCompanyMappings } from './aggregator-company-mappings.entity'
import { CompanyCommissions } from './company-commissions.entity'
import { CompanyMarineTrafficDetails } from './company-marine-traffic-details.entity'
import { CompanyMl } from './company-ml.entity'
import { CompanyTicketFlags } from './company-ticket-flags.entity'
import { CompanyWebCheckInDetails } from './company-webcheckin-details.entity'
import { CancellationFlags } from './cancellation-flags.entity'
import { Aggregators } from '../aggregators/aggregators.entity'
@Entity({
  name: 'companies',
  schema: 'ferry_company',
  comment: 'Store all travel services company details'
})
export class Companies extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({
    type: 'integer',
    nullable: true,
    comment: 'Foreign Key from travel_services'
  })
    travel_services_id?: number | null

  @Column({ length: 255 })
    name: string

  @Column({ type: 'varchar', length: 255, nullable: true })
    name_local?: string | null

  @Column({ length: 50 })
    code: string

  @Column({ type: 'text', nullable: true })
    logo?: string | null

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    transformer: ENTITY_TRANSFORMER.decimalTransformer
  })
    net_fare?: string | number | null

  @Column({
    type: 'smallint',
    nullable: true,
    comment: '1 = Daily, 2 = Weekly, 3 = Fortnight, 4 = Monthly, 5 = Quarterly'
  })
    clearing_type?: number | null

  @Column({
    type: 'smallint',
    nullable: true,
    comment: '0 = No, 1 = Yes'
  })
    has_fare_code?: number | null

  @Column({
    type: 'smallint',
    nullable: true,
    comment: '0 = No, 1 = Yes'
  })
    has_optional_tickets?: number | null

  @Column({
    type: 'smallint',
    nullable: true,
    comment: '0 = No, 1 = Yes'
  })
    has_direct_contract?: number | null

  @Column({
    type: 'smallint',
    nullable: true,
    comment: '0 = No, 1 = Yes'
  })
  has_web_checkin?: number | null // eslint-disable-line

  @Column({
    type: 'smallint',
    nullable: true,
    comment: '0 = No, 1 = Yes'
  })
  has_pta_cancellations?: number | null // eslint-disable-line

  @Column({
    type: 'smallint',
    nullable: true,
    comment: '0 = No, 1 = Yes'
  })
  has_partial_pta_cancellations?: number | null // eslint-disable-line

  @Column({
    type: 'smallint',
    nullable: true,
    comment: '0 = No, 1 = Yes'
  })
    has_open_tickets?: number | null

  @Column({
    type: 'smallint',
    nullable: true,
    comment: '0 = No, 1 = Yes'
  })
    has_partial_open_tickets?: number | null

  @Column({
    type: 'smallint',
    nullable: true,
    comment: '0 = No, 1 = Yes'
  })
    has_open_ticket_printed?: number | null

  @Column({
    type: 'smallint',
    nullable: true,
    comment: '0 = No, 1 = Yes'
  })
    cancel_in_one_steps?: number | null

  @Column({
    type: 'smallint',
    nullable: true,
    comment: '0 = No, 1 = Yes'
  })
    booking_without_passengers?: number | null

  @Column({
    type: 'smallint',
    nullable: true,
    comment: '0 = No, 1 = Yes'
  })
    open_ticket_only_once?: number | null

  @Column({
    type: 'smallint',
    nullable: true,
    comment: '0 = No, 1 = Yes'
  })
    direct_pdf_voucher?: number | null

  @Column({
    type: 'smallint',
    nullable: true,
    comment: '0 = No, 1 = Yes'
  })
    availability_limit?: number | null

  @Column({ type: 'boolean', default: false, comment: 'Enable optional tickets feature' })
    optional_tickets?: boolean

  @Column({ type: 'boolean', default: false, comment: 'Enable periods for optional tickets' })
    enable_periods?: boolean

  @Column({ type: 'int', nullable: true })
    last_minute_booking_value?: number | null

  @Column({ type: 'varchar', length: 10, nullable: true })
    last_minute_booking_unit?: 'MINUTES' | 'HOURS' | 'DAYS' | null

  @Column({ type: 'int', nullable: true })
    open_up_until_value?: number | null

  @Column({ type: 'varchar', length: 10, nullable: true })
    open_up_until_unit?: 'MINUTES' | 'HOURS' | 'DAYS' | null

  @Column({ type: 'int', nullable: true })
    far_date_booking_value?: number | null

  @Column({ type: 'varchar', length: 10, nullable: true })
    far_date_booking_unit?: 'MINUTES' | 'HOURS' | 'DAYS' | null

  @Column({ type: 'int', nullable: true })
    close_date_option_value?: number | null

  @Column({ type: 'varchar', length: 10, nullable: true })
    close_date_option_unit?: 'MINUTES' | 'HOURS' | 'DAYS' | null

  @Column({ type: 'int', nullable: true })
    far_date_option_value?: number | null

  @Column({ type: 'varchar', length: 10, nullable: true })
    far_date_option_unit?: 'MINUTES' | 'HOURS' | 'DAYS' | null

  @Column({ type: 'varchar', length: 1024, nullable: true })
    web_checkin_url?: string | null

  @Column({ type: 'boolean', default: false, comment: 'Enable thermal ticket printing' })
    thermal_ticket?: boolean

  @Column({ type: 'boolean', default: false, comment: 'Enable fare code (discount)' })
    fare_code?: boolean

  @Column({ type: 'boolean', default: false, comment: 'Enable credit limit for multiple codes' })
    credit_limit_multiple_codes?: boolean

  @Column({ type: 'varchar', length: 255, nullable: true })
    credit_codes?: string | null

  @Column({ type: 'boolean', default: false, comment: 'Exclude from credit limit display but calculate sales' })
    exclude_credit_limit_display?: boolean

  @Index()
  @Column({ type: 'varchar', length: 255, nullable: true })
    fleet_id?: string | null

  @Column({ type: 'varchar', length: 50, nullable: true })
    agency_code?: string | null

  @Column({ type: 'text', nullable: true })
    notes?: string | null

  @Column({ type: 'varchar', length: 255, nullable: true })
    web_name?: string | null

  @Column({ type: 'varchar', length: 255, nullable: true })
    web_page?: string | null

  @Column({
    type: 'text',
    nullable: true,
    comment: 'Address of the company. [Encrypted value stored]'
  })
    address?: string | null

  @Column({
    type: 'varchar',
    nullable: true,
    comment: 'Name of the city'
  })
    city_name?: string | null

  @Index()
  @Column({
    type: 'integer',
    nullable: true,
    comment: 'Foreign Key from states'
  })
    state_id?: number | null

  @Index()
  @Column({
    type: 'integer',
    nullable: true,
    comment: 'Foreign Key from countries'
  })
    country_id?: number | null

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({
    type: 'integer',
    nullable: true,
    comment: 'Foreign Key from aggregators - tracks which aggregator this company was imported from'
  })
    selling_from_aggregator_id?: number | null

  @Column({ type: 'varchar', length: 50, nullable: true })
    postal_code?: string | null

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    transformer: ENTITY_TRANSFORMER.decimalTransformer
  })
    credit_limit?: string | number | null

  @Column({
    type: 'smallint',
    nullable: true,
    comment: '0 = No, 1 = Yes. Indicates whether booking is allowed for a particular company'
  })
    booking_allowed?: number | null

  @Column({ type: 'text', nullable: true })
    pet_policy?: string | null

  @Column({ type: 'text', nullable: true, comment: 'Steps to follow for webcheckin text' })
    webcheckin_steps_text?: string | null

  @Column({
    type: 'timestamp',
    nullable: true,
    comment: 'In API call, we received the company name then update the availability date. if any company not received in api it means that available date is too old'
  })
    last_available_date?: Date | null

  @ApiProperty({
    type: Boolean,
    default: false,
    description: 'Is show parent vessel column in aggregator vessels listing when this company selected as filter.'
  })
  @Column({ type: 'boolean', default: false, comment: 'Is show parent vessel column in aggregator vessels listing when this company selected as filter.' })
    is_show_parent_vessel?: boolean

  @ApiProperty({
    type: Boolean,
    default: false,
    description: 'Is newly added Vessel'
  })
  @Column({ type: 'boolean', default: false, comment: 'Is newly added Vessel' })
    is_new?: boolean

  @ApiProperty({
    type: Boolean,
    default: false,
    description: 'Indicates if this company under Liknoss Umbrella'
  })
  @Column({ type: 'boolean', default: false, comment: 'Indicates if this company under Liknoss Umbrella' })
    liknoss_umbrella?: boolean

  @ApiPropertyOptional({
    type: Number,
    description: getAllEnumValues(softDeleteStatus)
  })
  @Column({
    type: 'smallint',
    default: softDeleteStatus.Active,
    comment: '0 = Inactive, 1 = Active. Current status of the record'
  })
    status?: number | null

  @ApiProperty({
    type: Boolean,
    default: false,
    description: 'Is e-ticket available'
  })
  @Column({ type: 'boolean', default: false, comment: 'Shows if e-ticket is available or not' })
  // eslint-disable-next-line
  has_eticket?: boolean

  @Column({ type: 'boolean', default: false, comment: 'Disable selling for this company (hide in booking workflow, show in customer panel)' })
    is_disable_selling?: boolean

  // WEBCHECKIN INFO
  @OneToOne(() => CompanyWebCheckInDetails, (companyWebcheckinInfo) => companyWebcheckinInfo.company) // eslint-disable-line
  company_webcheckin_info?: CompanyWebCheckInDetails // eslint-disable-line

  // CONTACTS
  @OneToMany(() => CompanyContacts, (companyContact) => companyContact.company)
    company_contacts?: CompanyContacts[]

  // STAMPS
  @OneToMany(() => CompanyStamps, (companyStamp) => companyStamp.company)
    company_stamps?: CompanyStamps[]

  // COMPANY ML
  @OneToMany(() => CompanyMl, (companyMl) => companyMl.company)
  company_mls?: CompanyMl[] // eslint-disable-line

  // COMPANY COMMISSION
  @OneToMany(() => CompanyCommissions, (compCommission) => compCommission.company)
    company_commissions?: CompanyCommissions[]

  // COMPANY
  @OneToOne(() => CompanyMarineTrafficDetails, (companyMarineTrafficInfo) => companyMarineTrafficInfo.company)
    company_marine_traffic?: CompanyMarineTrafficDetails | null

  // AGGREGATOR COMPANY MAPPING
  @OneToMany(() => AggregatorCompanyMappings, (aggregatorCompanyMapping) => aggregatorCompanyMapping.company)
    aggregator_company_mappings?: AggregatorCompanyMappings[]

  // AGGREGATOR COMPANY MAPPING
  @OneToMany(() => CompanyTicketFlags, (companyTicketFlag) => companyTicketFlag.company)
    company_ticket_flags?: CompanyTicketFlags[]

  // CANCELLATION FLAGS
  @OneToMany(() => CancellationFlags, (cancellationFlag) => cancellationFlag.company)
    cancellation_flags?: CancellationFlags[]

  // AGGREGATOR (selling_from_aggregator_id)
  @ManyToOne(() => Aggregators, (aggregator) => aggregator.id, {
    onDelete: 'SET NULL'
  })
  @JoinColumn([{ name: 'selling_from_aggregator_id', referencedColumnName: 'id' }])
    selling_from_aggregator?: Aggregators
}
