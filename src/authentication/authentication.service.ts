import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { ConfigService } from '@nestjs/config'
import { Response } from 'express'
import { v4 as uuidv4 } from 'uuid'
import { authenticator } from 'otplib'
import { toDataURL } from 'qrcode'

import { AdminUsers } from '@entities/administration/admin-users/admin-users.entity'
import { AdminUsersRepository } from '../admin-users/admin-users.repository'
import { ResetPasswordRepository } from './reset-password.repository'
import { findRecordOrThrowError } from '../utils/functions/database.helper'
import * as entity from '@entities/administration/authentication'
import { SendEmailUtility } from '../utils/functions/send-email.helper'
import { adminUserStatus } from '../admin-users/enums/admin-users.enums'
import * as dto from './dto'

@Injectable()
export class AuthenticationService {
  // eslint-disable-next-line
  constructor(
    private readonly resetPasswordRepository: ResetPasswordRepository,
    private readonly adminUserRepository: AdminUsersRepository,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly sendEmailUtility: SendEmailUtility
  ) {
    // this.generateFakePasswordHashAndSalt();
  }

  // private async generateFakePasswordHashAndSalt() {
  //   const password = 'Admin@123';
  //   const saltRounds = 10; // Recommended number of rounds by bcrypt

  //   // Generate salt
  /**
   * Authenticates an admin user using email and password.
   * If the email and password are valid, generates and returns a JWT access token.
   * @param loginData The DTO containing login information (email and password).
   * @param res The response object to pass through.
   * @returns A promise resolving to an object containing the user's email and a JWT access token.
   * @throws UnauthorizedException if the email or password is invalid.
   */
  async loginAdminUser (loginData: dto.LoginDto, res: Response) {
    // Destructure email and password from the login data
    const { email, password } = loginData

    // Find the admin user by email from the repository
    const adminUser = await this.adminUserRepository.findAdminUser(email)

    // If the user is not found or the password validation fails, throw an UnauthorizedException
    if (!adminUser || !(await adminUser.validatePassword(password))) {
      throw new UnauthorizedException('Invalid User!')
    }

    this.generateJwtToken(adminUser, res)

    return {
      email: adminUser.email
    }
  }

  /**
   * Logs in an admin user with two-factor authentication.
   * Sets the two-factor authentication flag and generates a JWT access token.
   * @param adminUser The admin user object containing user details.
   * @param res The response object to pass through.
   * @returns A promise resolving to an object containing the user's email.
   */
  async loginAdminUserWith2fa (adminUser: AdminUsers, res: Response) {
    // Set the two-factor authentication flag to true for the given admin user
    await this.adminUserRepository.setTwoFactorAuthenticationFlag(true, adminUser.id)

    // Generate a JWT token for the authenticated user with 2FA enabled
    this.generateJwtToken(adminUser, res, true)

    return {
      email: adminUser.email
    }
  }

  /**
   * Generates a JWT access token for the authenticated admin user.
   * Sets the token as a cookie in the response.
   * @param user The admin user object containing user details.
   * @param res The response object to set the cookie.
   * @param is2faAuthenticated Indicates if the user is authenticated with 2FA.
   * @returns An object containing the JWT access token.
   */
  private generateJwtToken (user: AdminUsers, res: Response, is2faAuthenticated = false): { accessToken: string } {
    // Create the payload for the JWT token
    const payload: dto.JwtPayload = {
      adminUserId: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      date: Date.now().toString(),
      is2faEnabled: user.is_2fa_enabled,
      is2faAuthenticated
    }

    // Sign the JWT token with the payload, secret, and expiration time
    const accessToken = this.jwtService.sign(payload, {
      secret: this.configService.get('jwt.secret'),
      expiresIn: Number(this.configService.get('jwt.expireIn'))
    })

    // Set the JWT token as an httpOnly, signed cookie
    res.cookie(
      'auth',
      { accessToken },
      // {
      //   signed: true, // Ensure cookie integrity
      //   httpOnly: true, // Prevent client-side access (XSS protection)
      //   maxAge: Number(this.configService.get('jwt.expireIn')) * 1000, // Set expiration
      //   secure: true, // Required for HTTPS
      // eslint-disable-next-line
      //   domain: this.configService.get('jwt.domain'), // Share across subdomains
      //   sameSite: 'none', // Allow cross-origin cookies
      //   path: '/' // Available for all routes
      // }
      // for local development
      {
        signed: true,
        httpOnly: true,
        maxAge: Number(this.configService.get('jwt.expireIn')) * 1000,
        secure: false, // Allow HTTP for local dev
        domain: undefined, // Do not set domain — defaults to current domain
        sameSite: 'lax', // Safer default, works cross-site navigation without needing 'secure'
        path: '/'
      }
    )

    // Return the generated JWT access token
    return { accessToken }
  }

  /**
   * Sends a 2FA setup verification code to the user's email.
   * @param adminUser The admin user to whom the code will be sent.
   * @returns A promise resolving to an object containing a success message.
   */
  async send2faSetupCode (adminUser: AdminUsers): Promise<{}> {
    try {
      // Verify user
      const dbAdminUser = await findRecordOrThrowError<AdminUsers>(this.adminUserRepository.manager, AdminUsers, 'email', adminUser.email, { status: adminUserStatus.Active })

      // Generate a random 6-digit verification code for 2FA setup
      const verificationCode = Math.floor(Math.pow(10, 5) + Math.random() * 9 * Math.pow(10, 5))

      // Save the verification code and its expiration to the admin user entity
      dbAdminUser.email_2fa_setup_code = verificationCode
      await this.adminUserRepository.save(dbAdminUser)

      // Send the reset password email to the user
      await this.sendEmailUtility.sendCodeToSetup2fa(adminUser.email, verificationCode)

      return {}
    } catch (error) {
      return {}
    }
  }

  /**
   * Generates a new two-factor authentication secret for the specified admin user.
   * Stores the generated secret in the database and returns a QR code data URL for the OTP.
   * @param adminUser The admin user object for whom the secret is generated.
   * @param code Email verification code specifically for setting up 2FA.
   * @returns A promise resolving to a data URL of the QR code for the OTP.
   */
  async generateTwoFactorAuthenticationSecret (adminUser: AdminUsers, code: number) {
    // Verify the code
    const dbAdminUser = await findRecordOrThrowError<AdminUsers>(this.adminUserRepository.manager, AdminUsers, 'email', adminUser.email, { status: adminUserStatus.Active })
    if (!dbAdminUser.email_2fa_setup_code || dbAdminUser.email_2fa_setup_code !== code) {
      throw new UnauthorizedException('Invalid verification code to setting up 2FA')
    }

    // Generate a new secret for two-factor authentication
    const secret = authenticator.generateSecret()

    // Create an OTP Auth URL using the user's email, a label ('Ferrytickets Admin'), and the generated secret
    const otpAuthUrl = authenticator.keyuri(adminUser.email, this.configService.get('twoFA.appName') ?? 'Ferrytickets Admin (N/A)', secret)

    // Store the generated secret in the database for the given admin user
    await this.adminUserRepository.setTwoFactorAuthenticationSecret(secret, adminUser.id)

    // Return a data URL for the QR code generated from the OTP Auth URL
    return await toDataURL(otpAuthUrl)
  }

  /**
   * Validates the provided two-factor authentication code for the specified user.
   * @param twoFactorAuthenticationCode The code to be validated.
   * @param user The admin user object containing the stored 2FA secret.
   * @returns A boolean indicating whether the provided code is valid.
   */
  isTwoFactorAuthenticationCodeValid (twoFactorAuthenticationCode: string, user: AdminUsers) {
    // Verify the provided 2FA code using the user's stored secret
    return authenticator.verify({
      token: twoFactorAuthenticationCode,
      secret: user?.secret_2fa ?? ''
    })
  }

  /**
   * Initiates the forgot password process for a user.
   * Generates a reset password token and sends a reset password email.
   * @param email The email of the user requesting password reset.
   * @returns A promise resolving to an object containing a message indicating that the reset password email has been sent.
   */
  async forgotPassword (email: string): Promise<void> {
    // Find the admin user by email
    const adminUser = await this.adminUserRepository.findOne({ where: { email, status: adminUserStatus.Active } })

    // If no user is found, throw a NotFoundException
    if (!adminUser) {
      throw new NotFoundException('No user found with the provided email address.')
    }

    // Generate a reset password token (UUID)
    const uuid = uuidv4()

    // Save the reset password token to the database
    await this.resetPasswordRepository.addOrUpdateResetPassword(adminUser.id, {
      admin_user_id: adminUser.id,
      uuid,
      is_expired: false
    })

    // Create a reset password URL using the generated token
    const resetPasswordUrl = `${this.configService.get('frontend.url')}/reset-password?uuid=${uuid}`

    // Send the reset password email to the user
    await this.sendEmailUtility.sendResetPasswordLink(adminUser.email, resetPasswordUrl)
  }

  /**
   * Resets the password for a user.
   * Verifies the reset password token (UUID) and checks if it's within 24 hours from the updated_at time.
   * If valid, updates the password in the admin user table.
   * @param uuid The reset password token (UUID) from the request.
   * @param newPassword The new password to be set for the user.
   * @returns A promise resolving to an object containing a message indicating that the password has been reset.
   */
  async resetPassword (uuid: string, newPassword: string): Promise<void> {
    // Find the reset password record by UUID
    const resetPasswordRecord = await findRecordOrThrowError(
      this.resetPasswordRepository.manager,
      entity.ResetPasswords,
      'uuid',
      uuid,
      { is_expired: false },
      'Invalid or expired reset password token.'
    )

    // Check if the reset password token is within 24 hours from the updated_at time
    const now = new Date()
    const tokenAge = now.getTime() - resetPasswordRecord.updated_at.getTime()
    const oneDayInMilliseconds = 24 * 60 * 60 * 1000

    if (tokenAge > oneDayInMilliseconds) {
      // If the token is expired, update the reset password record to mark it as expired
      throw new BadRequestException('The reset password token has expired.')
    }

    // Update the password in the admin user table
    await this.adminUserRepository.updatePassword(newPassword, resetPasswordRecord.admin_user_id)
    await this.resetPasswordRepository.expireResetPassword(resetPasswordRecord)
  }

  /**
   * Logs out the currently authenticated admin user.
   * Clears the authentication cookie and expires the JWT token on the client (cookie cleared on browser).
   * @param res The response object.
   * @returns A promise resolving to a success message.
   */
  async logoutAdminUser (res: Response) {
    res.clearCookie('auth', {
      httpOnly: true,
      secure: true,
      signed: true,
      // eslint-disable-next-line
      domain: this.configService.get('jwt.domain'),
      sameSite: 'none',
      path: '/'
    })
    // No actual token revocation here, just removes it from frontend
    return {}
  }
}
