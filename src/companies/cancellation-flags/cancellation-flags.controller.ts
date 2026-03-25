import { Controller, UseGuards } from '@nestjs/common'
import { ApiCookieAuth, ApiTags } from '@nestjs/swagger'
import { Jwt2faAuthGuard } from '../../authentication/jwt-2fa/jwt-2fa-auth.guard'
import { CancellationFlagsService } from './cancellation-flags.service'
import core from '@nestia/core'
import { CancellationFlagDto } from './dto/cancellation-flag.dto'
import { GET_USER } from '../../utils/decorators/get-user.decorator'
import { AdminUsers } from '@entities/administration/admin-users/admin-users.entity'
import { swagger } from './swagger.config'
import { HTTP_RESPONSE_MESSAGE, KEYWORD } from '../../utils/constants'
import { responseMessage } from '../../utils/decorators/response-message.decorator'
import { PaginationDto, PaginationResponseDto } from '../../utils/dtos/pagination.dto'
import { CancellationFlagResponseDto } from './dto/get-cancellation-flag.dto'

// Adding a Swagger tag for documentation purposes
@ApiTags('Companies >  Cancellation Flags')
@Controller('companies/cancellation-flags')
@UseGuards(Jwt2faAuthGuard)
@ApiCookieAuth('auth')
export class CancellationFlagsController {
  // eslint-disable-next-line
  constructor(private readonly cancellationFlagsService: CancellationFlagsService) {}

  // Endpoint for creating cancellation flag
  @core.TypedRoute.Post(':company_id')
  @swagger.createCancellationFlag()
  @responseMessage(HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.CANCELLATION_FLAG))
  async createCancellationFlag (@core.TypedParam('company_id') companyId: number, @core.TypedBody() cancellationFlagDto: CancellationFlagDto, @GET_USER() user: AdminUsers) {
    return await this.cancellationFlagsService.createCancellationFlag(cancellationFlagDto, companyId, user.id)
  }

  // Endpoint for updating cancellation flag
  @core.TypedRoute.Put(':company_id')
  @swagger.updateCancellationFlag()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.CANCELLATION_FLAG))
  async updateCancellationFlag (@core.TypedParam('company_id') companyId: number, @core.TypedBody() cancellationFlagDto: CancellationFlagDto, @GET_USER() user: AdminUsers) {
    return await this.cancellationFlagsService.updateCancellationFlag(cancellationFlagDto, companyId, user.id)
  }

  // Endpoint for fetching cancellation flags
  @core.TypedRoute.Get()
  @swagger.getAllCancellationFlagsWithFilterAndPagination()
  @responseMessage(HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.CANCELLATION_FLAG, true, true))
  async getAllAccommodationsWithFilterAndPagination (@core.TypedQuery() paginationInfo: PaginationDto): Promise<PaginationResponseDto> {
    return await this.cancellationFlagsService.getAllCancellationFlagsWithFilterAndPagination(paginationInfo)
  }

  // Endpoint for fetching cancellation flags by company codes (comma separated).
  @core.TypedRoute.Get('company-codes/:codes')
  @swagger.getCancellationFlagsByCompanyCodes()
  @responseMessage(HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.CANCELLATION_FLAG, false, false))
  async getCancellationFlagsByCompanyCodes (@core.TypedParam('codes') companyCodes: string): Promise<CancellationFlagResponseDto[]> {
    // Split the comma separated string into an array of trimmed codes.
    const codes = companyCodes.split(',').map((code) => code.trim())
    return await this.cancellationFlagsService.getCancellationFlagsByCompanyCodes(codes)
  }

  // Endpoint for fetching cancellation flag by company ID
  @core.TypedRoute.Get(':company_id')
  @swagger.getCancellationFlagByCompanyId()
  @responseMessage(HTTP_RESPONSE_MESSAGE.FIND_ONE(KEYWORD.CANCELLATION_FLAG))
  async getCancellationFlagByCompanyId (@core.TypedParam('company_id') companyId: number): Promise<CancellationFlagResponseDto> {
    return await this.cancellationFlagsService.getCancellationFlagByCompanyId(companyId)
  }
}
