import { HttpStatus, applyDecorators } from '@nestjs/common'
import { ApiBody, ApiConflictResponse, ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger'
import { BODY_JSON_OBJECT, COMPANIES_SWAGGER_OPERATIONS, HTTP_RESPONSE_MESSAGE, KEYWORD } from '../utils/constants'
import { PaginationDto } from '../utils/dtos/pagination.dto'
import { ERROR_RESPONSE, SUCCESS_RESPONSE } from '../utils/dtos/response.dto'
import * as dto from './dto'
import * as entity from '@entities/administration/companies'
import { IncentiveListResponseDto, IncentiveListQueryDto } from './dto/company-incentive.dto'

export const swagger = {
  createCompanyBasicInfo: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.CREATE_COMPANY_BASIC_INFO),
      ApiBody({ type: dto.CompanyBasicInfoDto, description: BODY_JSON_OBJECT(KEYWORD.COMPANY_BASIC_INFO) }),
      ApiCreatedResponse({
        type: SUCCESS_RESPONSE(dto.CompanyBasicInfoDto, entity.Companies, HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.COMPANY_BASIC_INFO), HttpStatus.CREATED)
      }),
      ApiConflictResponse({
        type: ERROR_RESPONSE(HttpStatus.CONFLICT, HTTP_RESPONSE_MESSAGE.CONFLICT(KEYWORD.COMPANY_CODE))
      })
    )
  },

  updateCompanyBasicInfo: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_COMPANY_BASIC_INFO),
      ApiParam({ name: 'company_id', type: Number, required: true, example: 1 }),
      ApiBody({ type: dto.CompanyBasicInfoDto, description: BODY_JSON_OBJECT(KEYWORD.COMPANY_BASIC_INFO) }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(dto.CompanyBasicInfoDto, entity.Companies, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_BASIC_INFO)) }),
      ApiConflictResponse({
        type: ERROR_RESPONSE(HttpStatus.CONFLICT, HTTP_RESPONSE_MESSAGE.CONFLICT(KEYWORD.COMPANY_CODE), 'PUT')
      }),
      ApiNotFoundResponse({
        type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY), 'PUT')
      })
    )
  },

  getAllCompaniesWithPaginationAndFilter: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.GET_ALL_COMPANIES_WITH_PAGINATION_AND_FILTER),
      ApiQuery({ type: PaginationDto }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(dto.GetCompaniesResponseDto, undefined, HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.COMPANY, true)) })
    )
  },

  getAllCompaniesEssentialInfoOnly: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.GET_ALL_COMPANIES_ESSENTIAL_INFO_ONLY),
      ApiOkResponse({ type: SUCCESS_RESPONSE(dto.GetCompaniesEssentialInfoResponseDto, undefined, HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.COMPANY)) })
    )
  },

  updateCompanyStatus: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_COMPANY_STATUS),
      ApiParam({ name: 'company_id', type: Number, required: true, example: 1 }),
      ApiParam({ name: 'status', type: Number, required: true, example: 1 }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(dto.CompanyBasicInfoDto, entity.Companies, HTTP_RESPONSE_MESSAGE.UPDATE_STATUS(KEYWORD.COMPANY)) }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY), 'PATCH') })
    )
  },

  updateCompanyFlag: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_COMPANY_FLAG),
      ApiParam({
        name: 'company_id',
        type: Number,
        required: true,
        example: 1,
        description: 'ID of the company to update the flag for'
      }),
      ApiParam({
        name: 'is_show_parent_vessel',
        type: Boolean,
        required: true,
        example: true,
        description: 'Flag indicating whether to show parent vessel (true or false)'
      }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(undefined, entity.Companies, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY))
      }),
      ApiNotFoundResponse({
        type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY), 'PATCH')
      })
    )
  },

  updateBookingAllowedStatus: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_BOOKING_ALLOWED_STATUS),
      ApiParam({ name: 'company_id', type: Number, required: true, example: 1 }),
      ApiParam({ name: 'status', type: Number, required: true, example: 1 }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(dto.CompanyBasicInfoDto, entity.Companies, HTTP_RESPONSE_MESSAGE.UPDATE_STATUS(KEYWORD.COMPANY_BOOKING)) }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY), 'PATCH') })
    )
  },

  createCompanyWebCheckIn: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.CREATE_COMPANY_WEB_CHECK_IN),
      ApiBody({
        type: dto.CompanyWebCheckInDto,
        description: BODY_JSON_OBJECT(KEYWORD.COMPANY_WEB_CHECK_IN)
      }),
      ApiCreatedResponse({
        type: SUCCESS_RESPONSE(dto.CompanyWebCheckInDto, entity.CompanyWebCheckInDetails, HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.COMPANY_WEB_CHECK_IN), HttpStatus.CREATED)
      })
    )
  },

  updateCompanyWebCheckIn: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_COMPANY_WEB_CHECK_IN),
      ApiParam({ name: 'company_webcheckin_id', type: Number, required: true, example: 1 }),
      ApiBody({
        type: dto.CompanyWebCheckInDto,
        description: BODY_JSON_OBJECT(KEYWORD.COMPANY_WEB_CHECK_IN)
      }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(dto.CompanyWebCheckInDto, entity.CompanyWebCheckInDetails, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_WEB_CHECK_IN)) }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY_WEB_CHECK_IN), 'PUT') })
    )
  },

  createCompanyMultiLanguage: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.CREATE_COMPANY_MULTI_LANGUAGE),
      ApiBody({
        type: dto.CompanyMultiLanguageDto,
        description: BODY_JSON_OBJECT(KEYWORD.COMPANY_MULTI_LANGUAGE)
      }),
      ApiCreatedResponse({
        type: SUCCESS_RESPONSE(dto.CompanyMultiLanguageDto, entity.CompanyMl, HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.COMPANY_MULTI_LANGUAGE), HttpStatus.CREATED)
      }),
      ApiConflictResponse({ type: ERROR_RESPONSE(HttpStatus.CONFLICT, HTTP_RESPONSE_MESSAGE.CONFLICT()) })
    )
  },

  updateCompanyMultiLanguage: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_COMPANY_MULTI_LANGUAGE),
      ApiParam({ name: 'company_ml_id', type: Number, required: true, example: 1 }),
      ApiBody({
        type: dto.CompanyMultiLanguageDto,
        description: BODY_JSON_OBJECT(KEYWORD.COMPANY_WEB_CHECK_IN)
      }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(dto.CompanyMultiLanguageDto, entity.CompanyMl, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_MULTI_LANGUAGE)) }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY_MULTI_LANGUAGE), 'PUT') })
    )
  },

  updateCompanyCancellationAmendmentsFlags: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_COMPANY_CANCELLATION_AMENDMENTS_FLAGS),
      ApiParam({ name: 'company_id', type: Number, required: true, example: 1 }),
      ApiBody({
        type: dto.CompanyCancellationAmendmentFlagsDto,
        description: BODY_JSON_OBJECT(KEYWORD.COMPANY_CANCELLATION_AMENDMENT_FLAGS)
      }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(dto.CompanyCancellationAmendmentFlagsDto, entity.Companies, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_CANCELLATION_AMENDMENT_FLAGS))
      }),
      ApiNotFoundResponse({
        type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY_CANCELLATION_AMENDMENT_FLAGS), 'PUT')
      })
    )
  },

  addOrUpdateCompanyCommission: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.ADD_OR_UPDATE_COMPANY_COMMISSION),
      ApiBody({ type: dto.CompanyCommissionDto, description: BODY_JSON_OBJECT(KEYWORD.COMPANY_COMMISSION) }),
      ApiCreatedResponse({
        type: SUCCESS_RESPONSE(dto.CompanyCommissionDto, entity.CompanyCommissions, HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.COMPANY_COMMISSION), HttpStatus.CREATED)
      }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY_COMMISSION)) })
    )
  },

  addOrUpdateCompanyMarineTraffic: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.ADD_OR_UPDATE_COMPANY_MARINE_TRAFFIC),
      ApiBody({ type: dto.CompanyMarineTrafficDto, description: BODY_JSON_OBJECT(KEYWORD.COMPANY_MARINE_INFO) }),
      ApiCreatedResponse({
        type: SUCCESS_RESPONSE(dto.CompanyMarineTrafficDto, entity.CompanyMarineTrafficDetails, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_MARINE_INFO), HttpStatus.CREATED)
      }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY_MARINE_INFO)) })
    )
  },

  // Content Management endpoints moved to Payload CMS Admin.

  getAggregatorCompanies: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.GET_AGGREGATOR_COMPANIES),
      ApiQuery({ type: dto.GetAggregatorCompaniesDto }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(dto.GetAggregatorCompaniesResponseDto, undefined, HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.AGGREGATOR_COMPANY))
      })
    )
  },

  // Delete Aggregator Company
  deleteAggregatorCompany: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.DELETE_AGGREGATOR_COMPANY),
      ApiParam({ name: 'aggregator_company_id', type: Number, required: true, example: 2 }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.AGGREGATOR_COMPANY)) })
    )
  },

  getAggregatorCompaniesEssentialInfoOnly: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.GET_AGGREGATOR_COMPANIES_ESSENTIAL_INFO_ONLY),
      ApiParam({ name: 'aggregator_company_id', type: Number, required: false, example: 1 }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(dto.GetAggregatorCompaniesEssentialInfo, undefined, HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.COMPANY))
      })
    )
  },

  getAggregatorCompanyMappings: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.GET_AGGREGATOR_COMPANY_MAPPINGS),
      ApiQuery({ type: PaginationDto }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(dto.GetAggregatorCompanyMappingResponse, undefined, HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.COMPANY_MAP))
      }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY)) })
    )
  },

  updateAggregatorCompanyMappings: () => {
    return applyDecorators(ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_AGGREGATOR_COMPANY_MAPPINGS), ApiBody({ type: dto.UpdateAggregatorCompaniesMapping, isArray: true }))
  },

  importAggregatorsCompanies: () => {
    return applyDecorators(ApiOperation(COMPANIES_SWAGGER_OPERATIONS.IMPORT_AGGREGATORS_COMPANIES), ApiBody({ type: dto.ImportAggregatorCompanies }))
  },

  addCompanyIncentive: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.ADD_COMPANY_INCENTIVE),
      ApiBody({ type: dto.CompanyIncentiveDto }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(dto.CompanyIncentiveDto, entity.CompanyIncentives, HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.COMPANY_INCENTIVE))
      }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY)) })
    )
  },

  getOneCompanyWithSubContent: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.GET_ONE_COMPANY_WITH_SUB_CONTENT),
      ApiParam({
        name: 'company_id',
        type: Number,
        required: true,
        example: 1,
        description: 'ID of the company to retrieve'
      }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(dto.CompanyWithSubContentResponseDto, undefined, HTTP_RESPONSE_MESSAGE.FIND_ONE(KEYWORD.COMPANY_SUB_MODULES))
      })
    )
  },

  updateCompanyTicketFlag: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_COMPANY_TICKET_FLAG),
      ApiParam({
        name: 'company_ticket_flag_id',
        type: Number,
        required: true,
        example: 1
      }),
      ApiParam({ name: 'value', type: Number, required: true, example: 1 }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(dto.CompanyTicketFlagDto, entity.CompanyTicketFlags, 'Company Ticket Flag value updated successfully.')
      }),
      ApiNotFoundResponse({
        type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, 'Record with company_ticket_flag_id "123" not found!', 'PATCH')
      })
    )
  },

  recalculateCompanyPercentage: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.RECALCULATE_COMPANY_PERCENTAGE),
      ApiParam({ name: 'company_id', type: Number, required: true, example: 1 }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(dto.CompanyResponse, entity.Companies, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_PERCENTAGE)) }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY), 'PATCH') })
    )
  },

  updateBasicTicketConfiguration: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_TICKET_CONFIGURATION),
      ApiParam({ name: 'company_id', type: Number, required: true, example: 1 }),
      ApiBody({ type: dto.UpdateBasicTicketConfiguration }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(dto.UpdateBasicTicketConfiguration, entity.Companies, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_BASIC_TICKET_CONFIGURATION)) }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY), 'PATCH') })
    )
  },

  getCompanyIncentives: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.GET_COMPANY_INCENTIVES),
      ApiParam({ name: 'company_id', type: Number, required: true, example: 1 }),
      ApiQuery({ type: IncentiveListQueryDto }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(IncentiveListResponseDto, undefined, HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.COMPANY_INCENTIVE))
      })
    )
  },

  updateCompanyIncentive: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_COMPANY_INCENTIVE),
      ApiParam({ name: 'incentive_id', type: Number, required: true, example: 1 }),
      ApiBody({ type: dto.CompanyIncentiveDto }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(dto.CompanyIncentiveDto, undefined, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_INCENTIVE))
      })
    )
  },

  updateLiknossUmbrellaFlag: () =>
    applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_LIKNOSS_UMBRELLA_FLAG),
      ApiParam({
        name: 'company_id',
        type: Number,
        required: true,
        description: 'ID of the company to update.'
      }),
      ApiBody({
        type: dto.UpdateLiknossUmbrellaDto,
        description: BODY_JSON_OBJECT('liknoss_umbrella')
      })
    ),

  updateCompanySellingFlag: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_COMPANY_SELLING_FLAG),
      ApiParam({ name: 'company_id', type: Number, required: true, example: 1 }),
      ApiBody({ type: dto.UpdateSellingFlagDto, description: BODY_JSON_OBJECT('is_disable_selling') }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(dto.UpdateSellingFlagDto, entity.Companies, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY)) }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.COMPANY), 'PATCH') })
    )
  },

  cronSyncAggregatorCompanies: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.CRON_SYNC_AGGREGATOR_COMPANIES),
      ApiParam({ name: 'aggregator_id', type: Number, required: true, example: 1 }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(undefined, undefined, 'Aggregator companies synced successfully') })
    )
  },

  getAggregatorDifferencesList: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.GET_AGGREGATOR_DIFFERENCES_LIST),
      ApiQuery({ type: dto.GetAggregatorDifferencesDto }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(dto.AggregatorDifferencesListResponseDto, undefined, HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.AGGREGATOR_COMPANY_DIFFERENCES)) })
    )
  },

  unkillAggregatorCompanies: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UNKILL_AGGREGATOR_COMPANIES),
      ApiBody({ type: dto.UnkillAggregatorCompaniesDto }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(undefined, undefined, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.AGGREGATOR_COMPANY)) })
    )
  },

  deleteAggregatorCompanies: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.DELETE_AGGREGATOR_COMPANIES),
      ApiBody({ type: dto.DeleteAggregatorCompaniesDto }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(undefined, undefined, HTTP_RESPONSE_MESSAGE.DELETE(KEYWORD.AGGREGATOR_COMPANY)) })
    )
  },

  updateAggregatorCompaniesDifferences: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_AGGREGATOR_COMPANIES_DIFFERENCES),
      ApiBody({ type: dto.UpdateAggregatorCompaniesDifferencesDto }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(undefined, undefined, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.AGGREGATOR_COMPANY)) })
    )
  },

  updateAggregatorCompany: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_AGGREGATOR_COMPANY),
      ApiParam({ name: 'aggregator_company_id', type: Number, required: true, example: 1 }),
      ApiBody({ type: dto.UpdateAggregatorCompanyDto }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(dto.UpdateAggregatorCompanyDto, entity.AggregatorCompanies, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.AGGREGATOR_COMPANY)) }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.AGGREGATOR_COMPANY)) }),
      ApiConflictResponse({ type: ERROR_RESPONSE(HttpStatus.CONFLICT, 'An aggregator company with this code already exists.') })
    )
  },

  updateAggregatorCompanySellingStatus: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_AGGREGATOR_COMPANY_SELLING_STATUS),
      ApiBody({ type: dto.UpdateAggregatorCompanySellingStatusDto }),
      ApiOkResponse({ type: SUCCESS_RESPONSE(undefined, undefined, HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.AGGREGATOR_COMPANY)) }),
      ApiNotFoundResponse({ type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, 'One or more aggregator companies not found.') })
    )
  }
}
