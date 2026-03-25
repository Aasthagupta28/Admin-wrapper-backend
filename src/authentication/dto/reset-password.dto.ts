import { ApiProperty } from '@nestjs/swagger'
import { tags } from 'typia'
import { PasswordType } from '../../utils/types/password.type'

export class ResetPasswordDto {
  @ApiProperty({
    example: '3325f6cf-93be-4124-8dc2-abb1af41f938', //eslint-disable-line
    required: true,
    description: 'UUID'
  })
    uuid: string & tags.Format<'uuid'>

  @ApiProperty({
    example: 'Admin@123',
    required: true,
    description: 'Password - Minimum length should be 8, Maximum length should be 20, Should contain at least 1 uppercase, 1 lowercase, 1 numeric and 1 special character.'
  })
    new_password: string & PasswordType
}
