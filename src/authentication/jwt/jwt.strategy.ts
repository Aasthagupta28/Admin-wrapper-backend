import { ExtractJwt, Strategy } from 'passport-jwt'
import { PassportStrategy } from '@nestjs/passport'
import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { AdminUsersRepository } from '../../admin-users/admin-users.repository'
import { JwtPayload } from '../dto/jwt-payload.interface'
import { Request } from 'express'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor (
    private readonly userRepository: AdminUsersRepository,
    configService: ConfigService
  ) {
    super({
      // Pass the request object to the callback function - By setting passReqToCallback: true, you instruct Passport to include the Express Request object (req) as the first parameter in the validate function of your strategy. This allows you to access properties and methods of the incoming HTTP request within your strategy's validation logic.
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
    })
  }

  /**
   * Validates the JWT payload and returns the user if found in the database.
   * @param payload The decoded JWT payload containing user information.
   * @returns The authenticated user object if found, or null if not found.
   */
  async validate (req: Request, payload: JwtPayload) {
    // Find the user in the database based on email and adminUserId from payload
    const user = await this.userRepository.findAdminUser(payload.email, payload.adminUserId)

    // If user is found, return the user object (considered authenticated)
    if (user) {
      return user
    }

    // Return null if user is not found (authentication fails)
    return null
  }
}
