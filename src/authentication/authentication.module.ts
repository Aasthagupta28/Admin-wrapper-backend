import { Module } from '@nestjs/common'
import { AuthenticationService } from './authentication.service'
import { AuthenticationController } from './authentication.controller'
import { JwtModule } from '@nestjs/jwt'
import { Jwt2faStrategy } from './jwt-2fa/jwt-2fa.strategy'
import { AdminUsersModule } from '../admin-users/admin-users.module'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { AdminUsersRepository } from '../admin-users/admin-users.repository'
import { JwtStrategy } from './jwt/jwt.strategy'
import { ResetPasswordRepository } from './reset-password.repository'
import { SendEmailUtility } from '../utils/functions/send-email.helper'

@Module({
  imports: [
    AdminUsersModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (config: ConfigService) => {
        return {
          secret: config.get<string>('jwt.secret'),
          signOptions: {
            expiresIn: Number(config.get<number>('jwt.expireIn'))
          }
        }
      },
      inject: [ConfigService]
    })
  ],
  controllers: [AuthenticationController],
  providers: [AuthenticationService, JwtStrategy, Jwt2faStrategy, AdminUsersRepository, SendEmailUtility, ResetPasswordRepository]
})
export class AuthenticationModule {}
