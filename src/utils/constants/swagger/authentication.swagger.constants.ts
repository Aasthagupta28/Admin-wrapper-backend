import { ApiOperationOptions } from '@nestjs/swagger'

export const AUTHENTICATION_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  LOGIN_ADMIN_USER: {
    summary: 'User Login',
    description: `This endpoint allows a user to login using JWT authentication.
        Upon successful login, a status code of 200 (OK) is returned.`
  },
  LOGOUT_ADMIN_USER: {
    summary: 'User Logout',
    description: 'This endpoint logs out the admin user by clearing authentication cookies and expiring the token on front-end.'
  },
  GENERATE_2FA: {
    summary: 'Generate 2FA Secret',
    description: 'This endpoint generates a secret for two-factor authentication.'
  },
  AUTHENTICATE_2FA: {
    summary: 'Authenticate 2FA',
    description: 'This endpoint verifies the 2FA code and logs in the user if valid.'
  },
  FORGOT_PASSWORD: {
    summary: 'Forgot Password',
    description: 'This endpoint allows a user to initiate a password reset by providing their email. A password reset link will be sent to the provided email address.'
  },
  RESET_PASSWORD: {
    summary: 'Reset Password',
    description: 'This endpoint allows a user to reset their password by providing a valid reset password token (UUID) and a new password.'
  },
  SEND_2FA_SETUP_EMAIL: {
    summary: 'Send 2FA Setup Email',
    description: 'This endpoint allows a user to get an email with verification code, so that they can verify it later to generate QR to setup 2FA.'
  }
}
