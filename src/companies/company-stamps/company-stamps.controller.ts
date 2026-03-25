import core from '@nestia/core'
import { Controller, HttpCode, HttpStatus, UseGuards } from '@nestjs/common'
import { ApiCookieAuth, ApiTags } from '@nestjs/swagger'
import { HTTP_RESPONSE_MESSAGE, KEYWORD } from '../../utils/constants'
import { responseMessage } from '../../utils/decorators/response-message.decorator'
import { PaginationDto, PaginationResponseDto } from '../../utils/dtos/pagination.dto'
import { companyStampStatus } from '../enums/companies.enums'
import { CompanyStampsService } from './company-stamps.service'
import { CompanyStampDto } from './dto/company-stamp.dto'
import { swagger } from './swagger.config'
import { Jwt2faAuthGuard } from '../../authentication/jwt-2fa/jwt-2fa-auth.guard'
import { AdminUsers } from '@entities/administration/admin-users/admin-users.entity'
import { GET_USER } from '../../utils/decorators/get-user.decorator'

// Adding a Swagger tag for documentation purposes
@ApiTags('Companies > Stamps')
@Controller('companies')
@UseGuards(Jwt2faAuthGuard)
@ApiCookieAuth('auth')
export class CompanyStampsController {
  // eslint-disable-next-line
  constructor(private readonly companyStampsService: CompanyStampsService) {}
  // Endpoint for creating company stamp
  @core.TypedRoute.Post('stamp')
  @swagger.createCompanyStamp()
  @HttpCode(HttpStatus.CREATED)
  @responseMessage(HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.COMPANY_STAMP))
  async createCompanyStamp (@core.TypedBody() createCompanyStamp: CompanyStampDto, @GET_USER() user: AdminUsers) {
    return await this.companyStampsService.createCompanyStamp(createCompanyStamp, user.id)
  }

  // Endpoint for updating company stamp
  @core.TypedRoute.Put('stamp/:company_stamp_id')
  @swagger.updateCompanyStamp()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_STAMP))
  async updateCompanyStamp (@core.TypedParam('company_stamp_id') id: number, @core.TypedBody() updateCompanyStamp: CompanyStampDto, @GET_USER() user: AdminUsers) {
    return await this.companyStampsService.updateCompanyStamp(+id, updateCompanyStamp, user.id)
  }

  // Endpoint for updating company stamp status
  @core.TypedRoute.Patch('stamp/status/:company_stamp_id/:status')
  @swagger.updateCompanyStampStatus()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE_STATUS(KEYWORD.COMPANY_STAMP))
  async updateCompanyStampStatus (@core.TypedParam('company_stamp_id') id: number, @core.TypedParam('status') status: companyStampStatus, @GET_USER() user: AdminUsers) {
    return await this.companyStampsService.updateCompanyStampPartially(
      +id,
      {
        status
      },
      user.id
    )
  }

  // Endpoint for fetching all company stamps with pagination
  @core.TypedRoute.Get('stamp/:company_id')
  @swagger.getAllCompanyStampsWithPagination()
  @responseMessage(HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.COMPANY_STAMP))
  async getAllCompanyStampsWithPagination (
    @core.TypedQuery() paginationInfo: PaginationDto & { aggregator_id?: number }, //eslint-disable-line
    @core.TypedParam('company_id') companyId: number
  ): Promise<PaginationResponseDto> {
    return await this.companyStampsService.getAllCompanyStampsWithPagination(paginationInfo, +companyId, paginationInfo.aggregator_id ? +paginationInfo.aggregator_id : undefined)
  }
}
