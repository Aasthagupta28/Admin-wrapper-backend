import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PassportStrategy } from '@nestjs/passport'
import { InjectDataSource } from '@nestjs/typeorm'
import { Request } from 'express'
import { ExtractJwt, Strategy, StrategyOptionsWithRequest } from 'passport-jwt'
import { DataSource } from 'typeorm'
import { AdminUsers } from '../../../databases/administration/entities/admin-users/admin-users.entity'
import { JwtPayload } from './jwt-payload.interface'

@Injectable()
export class Jwt2faStrategy extends PassportStrategy(Strategy, 'jwt-2fa') {
  constructor (
    @InjectDataSource('administration_database') readonly dataSource: DataSource,
    configService: ConfigService
  ) {
    super({
      // eslint-disable-next-line
      // Pass the request object to the callback function - By setting passReqToCallback: true, you instruct Passport to include the Express Request object (req) as the first parameter in the validate function of your strategy. This allows you to access properties and methods of the incoming HTTP request within your strategy's validation logic.

      // eslint-disable-next-line
      passReqToCallback: true,

      // Ignore token expiration (handled by application logic)
      // ignoreExpiration: true,

      // Extract JWT token from request using custom extractor
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: Request) => {
          // Extract token from signed cookie named 'auth'
          const auth = request?.signedCookies.auth
          if (!auth) {
            return null // Return null if 'auth' cookie is not present
          }
          return auth.accessToken // Return the accessToken from the 'auth' cookie
        }
      ]),

      // Secret key used to sign and verify JWT tokens
      secretOrKey: configService.get('jwt.secret')
    } as StrategyOptionsWithRequest)
  }

  /**
   * Validates the JWT payload and returns the user if found in the database.
   * @param payload The decoded JWT payload containing user information.
   * @returns The authenticated user object if found, or null if not found.
   */
  async validate (request: Request, payload: JwtPayload) {
    // Find the admin user in the repository based on the email from the JWT payload
    const user = await this.dataSource.manager.findOne(AdminUsers, { where: { email: payload?.email } })

    // Check if the user exists and if two-factor authentication (2FA) is disabled
    if (user && !user.is_2fa_enabled) {
      return user // Return the user if 2FA is disabled
    }

    // Check if the user has successfully authenticated with 2FA
    if (user && payload.is2faAuthenticated) {
      return user // Return the user if 2FA authentication is successful
    }

    // Return null if user is not found (authentication fails)
    return null
  }
}
