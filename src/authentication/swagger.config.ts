import { ApiBody, ApiCookieAuth, ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger'
import { applyDecorators } from '@nestjs/common'
import { HTTP_RESPONSE_MESSAGE } from '../utils/constants'
import * as dto from './dto'
import { SUCCESS_RESPONSE } from '../utils/dtos/response.dto'
import { AUTHENTICATION_SWAGGER_OPERATIONS } from '../utils/constants/swagger/authentication.swagger.constants'

export const swagger = {
  loginAdminUser: () => {
    return applyDecorators(
      ApiOperation(AUTHENTICATION_SWAGGER_OPERATIONS.LOGIN_ADMIN_USER),
      ApiBody({ type: dto.LoginDto }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(undefined, undefined, HTTP_RESPONSE_MESSAGE.LOGIN)
      })
    )
  },

  logoutAdminUser: () => {
    return applyDecorators(
      ApiOperation(AUTHENTICATION_SWAGGER_OPERATIONS.LOGOUT_ADMIN_USER),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(undefined, undefined, HTTP_RESPONSE_MESSAGE.LOGOUT)
      })
    )
  },

  generate2fa: () => {
    return applyDecorators(
      ApiCookieAuth('auth'),
      ApiParam({ name: 'code', type: Number, required: true }),
      ApiOperation(AUTHENTICATION_SWAGGER_OPERATIONS.GENERATE_2FA),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(undefined, undefined, HTTP_RESPONSE_MESSAGE.GENERATE_2FA_SECRET)
      })
    )
  },

  send2faSetupEmail: () => {
    return applyDecorators(
      ApiCookieAuth('auth'),
      ApiOperation(AUTHENTICATION_SWAGGER_OPERATIONS.SEND_2FA_SETUP_EMAIL),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(undefined, undefined, HTTP_RESPONSE_MESSAGE.SEND_2FA_SETUP_EMAIL)
      })
    )
  },

  authenticate2fa: () => {
    return applyDecorators(
      ApiCookieAuth('auth'),
      ApiOperation(AUTHENTICATION_SWAGGER_OPERATIONS.AUTHENTICATE_2FA),
      ApiBody({
        schema: {
          type: 'object',
          properties: {
            verification_code: { type: 'string' }
          }
        }
      }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(undefined, undefined, HTTP_RESPONSE_MESSAGE.AUTHENTICATE_2FA)
      })
    )
  },

  forgotPassword: () => {
    return applyDecorators(
      ApiOperation(AUTHENTICATION_SWAGGER_OPERATIONS.FORGOT_PASSWORD),
      ApiBody({
        schema: {
          type: 'object',
          properties: {
            email: { type: 'string', format: 'email' }
          }
        }
      }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(undefined, undefined, HTTP_RESPONSE_MESSAGE.FORGOT_PASSWORD)
      })
    )
  },

  resetPassword: () => {
    return applyDecorators(
      ApiOperation(AUTHENTICATION_SWAGGER_OPERATIONS.RESET_PASSWORD),
      ApiBody({ type: dto.ResetPasswordDto }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(undefined, undefined, HTTP_RESPONSE_MESSAGE.RESET_PASSWORD)
      })
    )
  }
}
