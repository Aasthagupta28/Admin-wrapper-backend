import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { softDeleteStatus } from '../../../../shared/enums/common.enums'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { Companies } from '../companies'

@Entity({
  name: 'company_contacts',
  schema: 'ferry_company',
  comment: 'Store all company contact information'
})
export class CompanyContacts extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from company' })
    company_id: number

  @Column({
    type: 'varchar',
    length: 255,
    comment: 'Department name of the company like Reservations, Accounting, Customer Service, Sales, Payment etc'
  })
    department_name: string

  @Column({
    type: 'varchar',
    nullable: true,
    comment: 'Phone number of the company. [Encrypted value stored]'
  })
    phone_number?: string | null

  @Column({
    type: 'varchar',
    nullable: true,
    comment: 'Extension of the phone number  [Encrypted value stored]'
  })
    extension?: string | null

  @Column({
    type: 'varchar',
    nullable: true,
    comment: 'Mobile number of the offices. [Encrypted value stored]'
  })
    mobile_number?: string | null

  @Column({
    type: 'varchar',
    nullable: true,
    comment: 'Contact person name. [Encrypted value stored]'
  })
    contact_name?: string | null

  @Column({
    type: 'varchar',
    nullable: true,
    comment: 'Contact person email. [Encrypted value stored]'
  })
    contact_email?: string | null

  @Column({
    type: 'varchar',
    nullable: true,
    comment: 'Store any notes of the company from the admin'
  })
    notes?: string | null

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

  // COMPANY
  @ManyToOne(() => Companies, (company) => company.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'company_id', referencedColumnName: 'id' }])
    company?: Companies
}
