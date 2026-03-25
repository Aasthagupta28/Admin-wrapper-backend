import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { tags } from 'typia'
import { companyContactStatus } from '../../enums/companies.enums'

export class PortOfficeContactDto {
  @ApiPropertyOptional({
    description: 'Primary Id of the port office Contact',
    example: 1
  })
    port_office_contact_id?: number | null

  @ApiProperty({
    description: 'Foreign Key from port_office',
    required: true,
    example: 1
  })
    port_office_id: number

  @ApiProperty({
    required: true,
    description: 'Department name of the company like Reservations, Accounting, Customer Service, Sales, Payment etc',
    example: 'Reservations'
  })
    department_name: string & tags.MaxLength<255>

  @ApiProperty({
    description: 'Phone number of the company. [Encrypted value stored]',
    example: '801 11 77 700'
  })
    phone_number?: string | null

  @ApiProperty({
    description: 'Extension of the phone number  [Encrypted value stored]',
    example: '801 11 77 700'
  })
    extension?: string | null

  @ApiProperty({
    description: 'Mobile number of the offices. [Encrypted value stored]',
    example: '+30 2104582640'
  })
    mobile_number?: string | null

  @ApiProperty({
    description: 'Contact person name. [Encrypted value stored]',
    example: 'Test Name'
  })
    contact_name?: string | null

  @ApiProperty({
    description: 'Contact person email. [Encrypted value stored]',
    example: 'test@test.com'
  })
    contact_email?: (string & tags.MaxLength<320> & tags.Format<'email'>) | null

  @ApiProperty({
    type: String,
    description: 'Store any notes of the company from the admin',
    example: 'This is test note.'
  })
    notes?: string | null

  @ApiProperty({ description: '0 = Inactive, 1 = Active', example: 1 })
    status?: companyContactStatus | null
}
