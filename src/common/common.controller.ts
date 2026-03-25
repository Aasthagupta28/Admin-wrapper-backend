import { Controller, HttpCode, HttpStatus } from '@nestjs/common'
import core from '@nestia/core'
import { ApiTags } from '@nestjs/swagger'

import { CommonService } from './common.service'
import { responseMessage } from '../utils/decorators/response-message.decorator'
import { HTTP_RESPONSE_MESSAGE, KEYWORD } from '../utils/constants'
import * as dto from './dto'
import { swagger } from './swagger.config'

// Adding a Swagger tag for documentation purposes
@ApiTags('Common')
@Controller('common')
export class CommonController {
  // eslint-disable-next-line
  constructor(private readonly commonService: CommonService) {}

  // Endpoint for soft deleting a record
  @core.TypedRoute.Delete('soft-delete')
  @swagger.softDeleteEntity()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.RECORD))
  async softDeleteEntity (@core.TypedQuery() softDeleteData: dto.SoftDeleteDto) {
    return await this.commonService.softDeleteEntity(softDeleteData)
  }

  // Endpoint for hard deleting a record
  @core.TypedRoute.Delete('hard-delete')
  @swagger.softDeleteEntity()
  @responseMessage(HTTP_RESPONSE_MESSAGE.REMOVE(KEYWORD.RECORD))
  async hardDeleteEntity (@core.TypedQuery() hardDeleteData: dto.HardDeleteDto) {
    return await this.commonService.hardDeleteEntity(hardDeleteData)
  }

  // Endpoint for fetch essential data for any module
  @core.TypedRoute.Post('essential-data')
  @HttpCode(HttpStatus.OK)
  @swagger.fetchEssentialDataForDropDown()
  @responseMessage(HTTP_RESPONSE_MESSAGE.DATA_FETCHED)
  async fetchEssentialDataForDropDown (@core.TypedBody() fetchEssentialDataDto: dto.FetchEssentialDataDto) {
    return await this.commonService.fetchEssentialDataForDropDown(fetchEssentialDataDto)
  }
}
