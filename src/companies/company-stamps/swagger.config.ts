import { applyDecorators, HttpStatus } from '@nestjs/common'
import { ApiBody, ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger'
import { BODY_JSON_OBJECT, COMPANIES_SWAGGER_OPERATIONS, HTTP_RESPONSE_MESSAGE, KEYWORD } from '../../utils/constants'
import { PaginationDto, PaginationResponseDto } from '../../utils/dtos/pagination.dto'
import { ERROR_RESPONSE, SUCCESS_RESPONSE } from '../../utils/dtos/response.dto'
import { CompanyStamps } from '@entities/administration/company-stamps/company-stamps.entity'
import { CompanyStampDto } from './dto/company-stamp.dto'

export const swagger = {
  createCompanyStamp: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.CREATE_COMPANY_STAMP),
      ApiBody({
        type: CompanyStampDto,
        description: BODY_JSON_OBJECT(KEYWORD.COMPANY_STAMP)
      }),
      ApiCreatedResponse({ type: SUCCESS_RESPONSE(CompanyStampDto, CompanyStamps, HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.COMPANY_STAMP), HttpStatus.CREATED) })
    )
  },

  updateCompanyStamp: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_COMPANY_STAMP),
      ApiParam({ name: 'company_stamp_id', type: Number, required: true, example: 1 }),
      ApiBody({
        type: CompanyStampDto,
        description: BODY_JSON_OBJECT(KEYWORD.COMPANY_STAMP)
      }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(CompanyStampDto, CompanyStamps, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_STAMP)) }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY_STAMP), 'PUT') })
    )
  },

  updateCompanyStampStatus: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_COMPANY_STAMP_STATUS),
      ApiParam({ name: 'company_stamp_id', type: Number, required: true, example: 1 }),
      ApiParam({ name: 'status', type: Number, required: true, example: 1 }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(CompanyStampDto, CompanyStamps, HTTP_RESPONSE_MESSAGE.UPDATE_STATUS(KEYWORD.COMPANY_STAMP)) }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY_STAMP), 'PUT') })
    )
  },

  getAllCompanyStampsWithPagination: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.GET_ALL_COMPANY_STAMPS_WITH_PAGINATION),
      ApiQuery({ type: PaginationDto }),
      ApiParam({ name: 'company_id', type: Number, required: true, example: 1 }),
      ApiQuery({ name: 'aggregator_id', type: Number, required: false, example: 1 }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(PaginationResponseDto, undefined, HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.COMPANY_STAMP)) })
    )
  }
}
