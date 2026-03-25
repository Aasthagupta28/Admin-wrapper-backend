import core from '@nestia/core'
import { Controller, HttpCode, HttpStatus, UseGuards } from '@nestjs/common'
import { ApiCookieAuth, ApiTags } from '@nestjs/swagger'
import { HTTP_RESPONSE_MESSAGE, KEYWORD } from '../../utils/constants'
import { responseMessage } from '../../utils/decorators/response-message.decorator'
import { PaginationDto } from '../../utils/dtos/pagination.dto'
import { CompanyPhotoCategories } from '@entities/administration/company-photo-categories/company-photo-categories.entity'
import { companyPhotoCategoryStatus } from '../enums/companies.enums'
import { CompanyPhotoCategoriesService } from './company-photo-categories.service'
import { CompanyPhotoCategoryDto } from './dto/company-photo-category.dto'
import { swagger } from './swagger.config'
import { Jwt2faAuthGuard } from '../../authentication/jwt-2fa/jwt-2fa-auth.guard'
import { AdminUsers } from '@entities/administration/admin-users/admin-users.entity'
import { GET_USER } from '../../utils/decorators/get-user.decorator'

// Adding a Swagger tag for documentation purposes
@ApiTags('Companies >  Photo Categories')
@Controller('companies')
@UseGuards(Jwt2faAuthGuard)
@ApiCookieAuth('auth')
export class CompanyPhotoCategoriesController {
  // eslint-disable-next-line
  constructor(private readonly companyPhotoCategoriesService: CompanyPhotoCategoriesService) {}

  // Endpoint for creating photo category
  @core.TypedRoute.Post('photo-category')
  @swagger.createCompanyPhotoCategory()
  @HttpCode(HttpStatus.CREATED)
  @responseMessage(HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.COMPANY_PHOTO_CATEGORY))
  async createCompanyPhotoCategory (@core.TypedBody() companyPhotoCategoryDto: CompanyPhotoCategoryDto, @GET_USER() user: AdminUsers) {
    return await this.companyPhotoCategoriesService.createCompanyPhotoCategory(companyPhotoCategoryDto, user.id)
  }

  // Endpoint for updating photo category
  @core.TypedRoute.Put('photo-category/:photo_category_id')
  @swagger.updateVesselPhotoCategory()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_PHOTO_CATEGORY))
  async updateVesselPhotoCategory (@core.TypedParam('photo_category_id') id: number, @core.TypedBody() updatePhotoCategory: CompanyPhotoCategoryDto, @GET_USER() user: AdminUsers) {
    return await this.companyPhotoCategoriesService.updateCompanyPhotoCategory(+id, updatePhotoCategory, user.id)
  }

  // Endpoint for updating company photo category status
  @core.TypedRoute.Patch('photo-category/status/:company_photo_category_id/:status')
  @swagger.updateCompanyPhotoCategoryStatus()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_PHOTO_CATEGORY))
  async updateCompanyPhotoCategoryStatus (
    @core.TypedParam('company_photo_category_id') id: number,
    @core.TypedParam('status') status: companyPhotoCategoryStatus,
    @GET_USER() user: AdminUsers
  ) {
    return await this.companyPhotoCategoriesService.updateCompanyPhotoCategoryStatus(+id, status, user.id)
  }

  // Endpoint for fetching photo categories or one photo category with pagination
  @core.TypedRoute.Get('photo-category/:photo_category_id')
  @swagger.getCompanyPhotoCategory()
  @responseMessage(HTTP_RESPONSE_MESSAGE.FIND_ONE(KEYWORD.COMPANY_PHOTO_CATEGORY))
  async getCompanyPhotoCategory (
    @core.TypedQuery() paginationData: PaginationDto,
    @core.TypedParam('photo_category_id') id: string
  ): Promise<CompanyPhotoCategories | { data: CompanyPhotoCategories[]; total: number }> {
    return await this.companyPhotoCategoriesService.getCompanyPhotoCategory(paginationData, id ? parseInt(id) : undefined)
  }
}
