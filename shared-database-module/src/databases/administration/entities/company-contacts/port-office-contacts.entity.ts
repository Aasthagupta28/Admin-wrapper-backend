import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { softDeleteStatus } from '../../../../shared/enums/common.enums'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { PortOffices } from '../port-offices/port-offices.entity'

@Entity({
  name: 'port_office_contacts',
  schema: 'ferry_company',
  comment: 'Store all port offices contacts'
})
export class PortOfficeContacts extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @ApiPropertyOptional({ example: 1 })
  @Index()
  @Column({ type: 'integer', comment: 'Foreign Key from port_office' })
    port_office_id: number

  @ApiPropertyOptional({ example: 'Department Name' })
  @Column({
    name: 'department_name',
    type: 'varchar',
    length: 255,
    comment: 'Department name of the company like Reservations, Accounting, Customer Service, Sales, Payment etc'
  })
    department_name?: string | null

  @ApiPropertyOptional({ example: '021 9999 999' })
  @Column({
    type: 'varchar',
    nullable: true,
    comment: 'Phone number of the company. [Encrypted value stored]'
  })
    phone_number?: string | null

  @ApiPropertyOptional({ example: 'Test Extension' })
  @Column({
    type: 'varchar',
    nullable: true,
    comment: 'Extension of the phone number  [Encrypted value stored]'
  })
    extension?: string | null

  @ApiPropertyOptional({ example: '+1 9999 999' })
  @Column({
    type: 'varchar',
    nullable: true,
    comment: 'Mobile number of the offices. [Encrypted value stored]'
  })
    mobile_number?: string | null

  @ApiPropertyOptional({ example: 'test' })
  @Column({
    type: 'varchar',
    nullable: true,
    comment: 'Contact person name. [Encrypted value stored]'
  })
    contact_name?: string | null

  @ApiPropertyOptional({ example: 'test@test.com' })
  @Column({
    type: 'varchar',
    nullable: true,
    comment: 'Contact person email. [Encrypted value stored]'
  })
    contact_email?: string | null

  @ApiPropertyOptional({ example: 'notes' })
  @Column({
    type: 'varchar',
    nullable: true,
    comment: 'Store any notes of the company from the admin'
  })
    notes?: string | null

  @ApiPropertyOptional({ example: softDeleteStatus.Active })
  @Column({
    type: 'smallint',
    default: softDeleteStatus.Active,
    comment: getAllEnumValues(softDeleteStatus)
  })
    status: number

  // COUNTRY
  @ManyToOne(() => PortOffices, (portOffice) => portOffice.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'port_office_id', referencedColumnName: 'id' }])
    port_office?: PortOffices
}
