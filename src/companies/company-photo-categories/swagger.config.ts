import { applyDecorators, HttpStatus } from '@nestjs/common'
import { ApiBody, ApiConflictResponse, ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiResponse } from '@nestjs/swagger'
import { COMPANIES_SWAGGER_OPERATIONS } from '../../utils/constants'
import { PaginationDto } from '../../utils/dtos/pagination.dto'
import { ERROR_RESPONSE, SUCCESS_RESPONSE } from '../../utils/dtos/response.dto'
import { CompanyPhotoCategories } from '@entities/administration/company-photo-categories/company-photo-categories.entity'
import { CompanyPhotoCategoryDto } from './dto/company-photo-category.dto'

export const swagger = {
  createCompanyPhotoCategory: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.CREATE_COMPANY_PHOTO_CATEGORY),
      ApiBody({
        type: CompanyPhotoCategoryDto,
        description: 'JSON structure for Photo Category'
      }),
      ApiCreatedResponse({
        type: SUCCESS_RESPONSE(CompanyPhotoCategoryDto, CompanyPhotoCategories, 'Photo category created successfully.', HttpStatus.CREATED)
      }),
      ApiConflictResponse({
        type: ERROR_RESPONSE(HttpStatus.CONFLICT, 'The company photo category with the provided "category name" already exists in the system.')
      })
    )
  },

  updateVesselPhotoCategory: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_VESSEL_PHOTO_CATEGORY),
      ApiParam({
        name: 'photo_category_id',
        type: Number,
        required: true,
        example: 1
      }),
      ApiBody({
        type: CompanyPhotoCategoryDto,
        description: 'JSON structure for Photo Category'
      }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(CompanyPhotoCategoryDto, CompanyPhotoCategories, 'Company photo category updated successfully.')
      }),
      ApiNotFoundResponse({
        type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, 'Company photo category not found!', 'PUT')
      }),
      ApiConflictResponse({
        type: ERROR_RESPONSE(HttpStatus.CONFLICT, 'The vessel photo category with the provided "type name" already exists in the system.', 'PUT')
      })
    )
  },

  updateCompanyPhotoCategoryStatus: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.UPDATE_COMPANY_PHOTO_CATEGORY_STATUS),
      ApiParam({
        name: 'company_photo_category_id',
        type: Number,
        required: true,
        example: 1
      }),
      ApiParam({ name: 'status', type: Number, required: true, example: 1 }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(CompanyPhotoCategoryDto, CompanyPhotoCategories, 'Company photo category updated successfully.')
      }),
      ApiNotFoundResponse({
        type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, 'Company photo category not found!', 'PATCH')
      }),
      ApiConflictResponse({
        type: ERROR_RESPONSE(HttpStatus.CONFLICT, 'The company photo category with the provided "type name" already exists in the system.', 'PATCH')
      })
    )
  },

  getCompanyPhotoCategory: () => {
    return applyDecorators(
      ApiOperation(COMPANIES_SWAGGER_OPERATIONS.GET_COMPANY_PHOTO_CATEGORY),
      ApiParam({
        name: 'photo_category_id',
        type: Number,
        required: false,
        example: 1
      }),
      ApiQuery({ type: PaginationDto }),
      ApiOkResponse({
        type: SUCCESS_RESPONSE(CompanyPhotoCategoryDto, CompanyPhotoCategories, 'Company Photo category(s) fetched successfully.', HttpStatus.OK, true)
      }),
      ApiResponse({
        type: SUCCESS_RESPONSE(CompanyPhotoCategoryDto, CompanyPhotoCategories, 'Company Photo category(s) fetched successfully.')
      }),
      ApiNotFoundResponse({
        type: ERROR_RESPONSE(HttpStatus.NOT_FOUND, 'Company Photo category not found!', 'GET')
      })
    )
  }
}
