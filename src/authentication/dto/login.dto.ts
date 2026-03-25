import { ApiProperty } from '@nestjs/swagger'
import { tags } from 'typia'
import { PasswordType } from '../../utils/types/password.type'

export class LoginDto {
  @ApiProperty({
    example: 'test@test.com',
    required: true,
    description: 'Email Id'
  })
    email: string & tags.Format<'email'> & tags.MaxLength<255>

  @ApiProperty({
    example: 'Admin@123',
    required: true,
    description: 'Password - Minimum length should be 8, Maximum length should be 20, Should contain at least 1 uppercase, 1 lowercase, 1 numeric and 1 special character.'
  })
    password: string & PasswordType
}
