import { HttpStatus, applyDecorators } from '@nestjs/common'
import { ApiBody, ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger'
import { BODY_JSON_OBJECT, COMPANIES_SWAGGER_OPERATIONS, HTTP_RESPONSE_MESSAGE, KEYWORD } from '../../utils/constants'
import { PaginationDto, PaginationResponseDto } from '../../utils/dtos/pagination.dto'
import { ERROR_RESPONSE, SUCCESS_RESPONSE } from '../../utils/dtos/response.dto'
import { CompanyContactDto } from './dto/company-contact.dto'
import { PortOfficeContactDto } from './dto/port-office-contact.dto'
import * as entity from '@entities/administration/company-contacts'

export const swagger = {
  createCompanyContact: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.CREATE_COMPANY_CONTACT),
      ApiBody({
        type: CompanyContactDto,
        description: BODY_JSON_OBJECT(KEYWORD.COMPANY_CONTACT)
      }),
      ApiCreatedResponse({
        type: SUCCESS_RESPONSE(CompanyContactDto, entity.CompanyContacts, HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.COMPANY_CONTACT), HttpStatus.CREATED)
      })
    )
  },

  updateCompanyContact: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_COMPANY_CONTACT),
      ApiParam({ name: 'company_contact_id', type: Number, required: true, example: 1 }),
      ApiBody({
        type: CompanyContactDto,
        description: BODY_JSON_OBJECT(KEYWORD.COMPANY_CONTACT)
      }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(CompanyContactDto, entity.CompanyContacts, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_CONTACT)) }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY_CONTACT), 'PUT') })
    )
  },

  updateCompanyContactStatus: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_COMPANY_CONTACT_STATUS),
      ApiParam({ name: 'company_contact_id', type: Number, required: true, example: 1 }),
      ApiParam({ name: 'status', type: Number, required: true, example: 1 }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(CompanyContactDto, entity.CompanyContacts, HTTP_RESPONSE_MESSAGE.UPDATE_STATUS(KEYWORD.COMPANY_CONTACT)) }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY_CONTACT), 'PUT') })
    )
  },

  getAllCompanyContactsWithPagination: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.GET_ALL_COMPANY_CONTACTS_WITH_PAGINATION),
      ApiQuery({ type: PaginationDto }),
      ApiParam({ name: 'company_id', type: Number, required: true, example: 1 }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(PaginationResponseDto, undefined, HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.COMPANY_CONTACT)) })
    )
  },
  addOrUpdatePortOfficeContact: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.ADD_OR_UPDATE_PORT_OFFICE_CONTACT),
      ApiBody({ type: PortOfficeContactDto, description: BODY_JSON_OBJECT(KEYWORD.PORT_OFFICE_CONTACT) }),
      ApiCreatedResponse({
        type: SUCCESS_RESPONSE(PortOfficeContactDto, entity.PortOfficeContacts, HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.PORT_OFFICE_CONTACT), HttpStatus.CREATED)
      }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.PORT_OFFICE)) })
    )
  },

  getAllPortOfficeContactsWithPagination: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.GET_ALL_PORT_OFFICE_CONTACTS_WITH_PAGINATION),
      ApiQuery({ type: PaginationDto }),
      ApiParam({ name: 'port_office_id', type: Number, required: true, example: 1 }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(PaginationResponseDto, undefined, HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.PORT_OFFICE_CONTACT)) })
    )
  }
}
