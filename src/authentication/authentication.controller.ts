import { Controller, HttpCode, HttpStatus, Res, UnauthorizedException, UseGuards } from '@nestjs/common'
import core from '@nestia/core'
import { ApiTags } from '@nestjs/swagger'
import { Response } from 'express'

import { AuthenticationService } from './authentication.service'
import { JwtAuthGuard } from './jwt/jwt-auth.guard'
import { responseMessage } from '../utils/decorators/response-message.decorator'
import { GET_USER } from '../utils/decorators/get-user.decorator'
import * as dto from './dto'
import { HTTP_RESPONSE_MESSAGE } from '../utils/constants'
import { swagger } from './swagger.config'
import { Jwt2faAuthGuard } from './jwt-2fa/jwt-2fa-auth.guard'

@ApiTags('Authentication')
@Controller('authentication')
export class AuthenticationController {
  // eslint-disable-next-line
  constructor(private readonly authenticationService: AuthenticationService) {}

  // Endpoint for login
  @core.TypedRoute.Post('/admin-login')
  @swagger.loginAdminUser()
  @responseMessage(HTTP_RESPONSE_MESSAGE.LOGIN)
  @HttpCode(HttpStatus.OK)
  async loginAdminUser (@core.TypedBody() loginData: dto.LoginDto, @Res({ passthrough: true }) res: Response) {
    return await this.authenticationService.loginAdminUser(loginData, res)
  }

  // Endpoint for logout
  @core.TypedRoute.Post('/admin-logout')
  @swagger.logoutAdminUser()
  @UseGuards(Jwt2faAuthGuard)
  @responseMessage(HTTP_RESPONSE_MESSAGE.LOGOUT)
  @HttpCode(HttpStatus.OK)
  async logoutAdminUser (@Res({ passthrough: true }) res: Response) {
    return await this.authenticationService.logoutAdminUser(res)
  }

  // Endpoint to send 2FA setup verification code via email and generate 2FA QR code
  @core.TypedRoute.Post('2fa/setup/send-code')
  @swagger.send2faSetupEmail()
  @UseGuards(JwtAuthGuard)
  @responseMessage(HTTP_RESPONSE_MESSAGE.SEND_2FA_SETUP_EMAIL)
  async send2faSetupCode (@GET_USER() adminUser) {
    return await this.authenticationService.send2faSetupCode(adminUser)
  }

  // Endpoint to generate 2FA secret
  @core.TypedRoute.Post('2fa/generate/:code')
  @swagger.generate2fa()
  @UseGuards(JwtAuthGuard)
  @responseMessage(HTTP_RESPONSE_MESSAGE.GENERATE_2FA_SECRET)
  async generate2fa (@GET_USER() adminUser, @core.TypedParam('code') code: number) {
    return await this.authenticationService.generateTwoFactorAuthenticationSecret(adminUser, code)
  }

  // Endpoint to authenticate 2FA
  @core.TypedRoute.Post('2fa/authenticate')
  @swagger.authenticate2fa()
  @responseMessage(HTTP_RESPONSE_MESSAGE.AUTHENTICATE_2FA)
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  // eslint-disable-next-line
  async authenticate2fa(@GET_USER() adminUser, @core.TypedBody() authData: { verification_code: string }, @Res({ passthrough: true }) res: Response) {
    //eslint-disable-line
    const isCodeValid = this.authenticationService.isTwoFactorAuthenticationCodeValid(authData.verification_code, adminUser)
    if (!isCodeValid) {
      throw new UnauthorizedException('Wrong authentication code')
    }
    return this.authenticationService.loginAdminUserWith2fa(adminUser, res)
  }

  // Endpoint to handle forgot password
  @core.TypedRoute.Post('forgot-password')
  @swagger.forgotPassword()
  @responseMessage(HTTP_RESPONSE_MESSAGE.FORGOT_PASSWORD)
  @HttpCode(HttpStatus.OK)
  async forgotPassword (@core.TypedBody() forgotPasswordData: { email: string }) {
    return this.authenticationService.forgotPassword(forgotPasswordData.email)
  }

  // Endpoint to handle reset password
  @core.TypedRoute.Post('reset-password')
  @swagger.resetPassword()
  @responseMessage(HTTP_RESPONSE_MESSAGE.RESET_PASSWORD)
  @HttpCode(HttpStatus.OK)
  async resetPassword (@core.TypedBody() resetPasswordData: dto.ResetPasswordDto) {
    return this.authenticationService.resetPassword(resetPasswordData.uuid, resetPasswordData.new_password)
  }
}
