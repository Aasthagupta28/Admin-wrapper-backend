import { ApiBody, ApiOperation, ApiQuery } from '@nestjs/swagger'
import { applyDecorators } from '@nestjs/common'
import * as dto from './dto'
import { COMMON_SWAGGER_OPERATIONS } from '../utils/constants/swagger/common.swagger.constants'

export const swagger = {
  softDeleteEntity: () => {
    return applyDecorators(ApiOperation(COMMON_SWAGGER_OPERATIONS.SOFT_DELETE_ENTITY), ApiQuery({ type: dto.SoftDeleteDto }))
  },

  hardDeleteEntity: () => {
    return applyDecorators(ApiOperation(COMMON_SWAGGER_OPERATIONS.HARD_DELETE_ENTITY), ApiQuery({ type: dto.HardDeleteDto }))
  },

  fetchAggregatorMappings: () => {
    return applyDecorators(ApiOperation(COMMON_SWAGGER_OPERATIONS.FETCH_AGGREGATOR_MAPPINGS), ApiQuery({ type: dto.FetchAggregatorMappingsDto }))
  },

  updateCodesJsonFromAggregatorMappings: () => {
    return applyDecorators(ApiOperation(COMMON_SWAGGER_OPERATIONS.UPDATE_CODES_JSON_FROM_AGGREGATOR_MAPPINGS))
  },

  fetchEssentialDataForDropDown: () => {
    return applyDecorators(ApiOperation(COMMON_SWAGGER_OPERATIONS.FETCH_ESSENTIAL_DATA_FOR_DROP_DOWN), ApiBody({ type: dto.FetchEssentialDataDto }))
  }
}
