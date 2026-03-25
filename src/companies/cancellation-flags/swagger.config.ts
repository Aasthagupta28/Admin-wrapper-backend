import { applyDecorators, HttpStatus } from '@nestjs/common'
import { ApiBadRequestResponse, ApiBody, ApiConflictResponse, ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger'
import { CancellationFlagDto } from './dto/cancellation-flag.dto'
import { BODY_JSON_OBJECT, COMPANIES_SWAGGER_OPERATIONS, HTTP_RESPONSE_MESSAGE, KEYWORD } from '../../utils/constants'
import { ERROR_RESPONSE, SUCCESS_RESPONSE } from '../../utils/dtos/response.dto'
import { CancellationFlags } from '@entities/administration/companies/cancellation-flags.entity'
import { PaginationDto } from 'src/utils/dtos/pagination.dto'
import { GetCancellationFlagDto } from './dto/get-cancellation-flag.dto'

export const swagger = {
  createCancellationFlag: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.CREATE_CANCELLATION_FLAG),
      ApiParam({ name: 'company_id', type: Number, required: true, example: 1 }),
      ApiBody({ type: CancellationFlagDto, description: BODY_JSON_OBJECT(KEYWORD.CANCELLATION_FLAG) }),
      ApiCreatedResponse({
        type: SUCCESS_RESPONSE(CancellationFlagDto, CancellationFlags, HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.CANCELLATION_FLAG), HttpStatus.CREATED)
      }),
      ApiBadRequestResponse({ type: ERROR_RESPONSE(HttpStatus.BAD_REQUEST, HTTP_RESPONSE_MESSAGE.BAD_REQUEST(KEYWORD.CANCELLATION_FLAG), 'POST') }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.CANCELLATION_FLAG), 'POST') }),
      ApiConflictResponse({ type: ERROR_RESPONSE(HttpStatus.CONFLICT, HTTP_RESPONSE_MESSAGE.CONFLICT(KEYWORD.CANCELLATION_FLAG), 'POST') })
    )
  },

  updateCancellationFlag: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_CANCELLATION_FLAG),
      ApiParam({ name: 'company_id', type: Number, required: true, example: 1 }),
      ApiBody({ type: CancellationFlagDto, description: BODY_JSON_OBJECT(KEYWORD.CANCELLATION_FLAG) }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(CancellationFlagDto, CancellationFlags, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.CANCELLATION_FLAG)) }),
      ApiBadRequestResponse({ type: ERROR_RESPONSE(HttpStatus.BAD_REQUEST, HTTP_RESPONSE_MESSAGE.BAD_REQUEST(KEYWORD.CANCELLATION_FLAG), 'PUT') }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.CANCELLATION_FLAG), 'PUT') })
    )
  },

  getAllCancellationFlagsWithFilterAndPagination: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.GET_ALL_CANCELLATION_FLAGS_WITH_PAGINATION_AND_FILTER),
      ApiQuery({ type: PaginationDto }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(PaginationDto, undefined, HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.CANCELLATION_FLAG, true, true))
      })
    )
  },

  getCancellationFlagByCompanyId: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.GET_CANCELLATION_FLAG_DETAILS),
      ApiParam({ name: 'company_id', type: Number, required: true, example: 1 }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(GetCancellationFlagDto, undefined, HTTP_RESPONSE_MESSAGE.FIND_ONE(KEYWORD.CANCELLATION_FLAG))
      }),
      ApiBadRequestResponse({
        type: ERROR_RESPONSE(HttpStatus.BAD_REQUEST, HTTP_RESPONSE_MESSAGE.BAD_REQUEST(KEYWORD.CANCELLATION_FLAG), 'GET')
      }),
      ApiNotFoundResponse({
        type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.CANCELLATION_FLAG), 'GET')
      })
    )
  },

  getCancellationFlagsByCompanyCodes: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.GET_CANCELLATION_FLAGS_BY_COMPANY_CODES),
      ApiParam({ name: 'codes', type: String, required: true, example: 'MIN,SJT,ZAN' }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(GetCancellationFlagDto, undefined, HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.CANCELLATION_FLAG, false, false))
      }),
      ApiBadRequestResponse({
        type: ERROR_RESPONSE(HttpStatus.BAD_REQUEST, HTTP_RESPONSE_MESSAGE.BAD_REQUEST(KEYWORD.CANCELLATION_FLAG), 'GET')
      }),
      ApiNotFoundResponse({
        type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.CANCELLATION_FLAG), 'GET')
      })
    )
  }
}
