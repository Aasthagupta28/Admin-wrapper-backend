import { tags } from 'typia'

/* eslint-disable */
// Define a custom type tag PasswordType using typia
export type PasswordType = tags.TagBase<{
  kind: 'password' // Specifies the kind of tag as 'password'
  target: 'string' // Specifies the target type as 'string'
  value: undefined // Indicates that the value is undefined (not used in this context)
  validate: `
      $input.length >= 8 &&      // Password length must be at least 8 characters
      $input.length <= 20 &&     // Password length must not exceed 20 characters
      /[A-Z]/.test($input) &&    // At least one uppercase letter
      /[a-z]/.test($input) &&    // At least one lowercase letter
      /[0-9]/.test($input) &&    // At least one numeric character
      /[!@#\$%\^\&*\)\(+=._-]/.test($input)  // At least one special character
    `
  error: 'Password must be between 8 to 20 characters long and contain at least one uppercase letter, one lowercase letter, one numeric digit, and one special character.'
}>
/* eslint-enable */
