import { Controller, HttpCode, HttpStatus, UseGuards } from '@nestjs/common'
import { ApiCookieAuth, ApiTags } from '@nestjs/swagger'
import { CompanyContactsService } from './company-contacts.service'
import core from '@nestia/core'
import { HTTP_RESPONSE_MESSAGE, KEYWORD } from '../../utils/constants'
import { responseMessage } from '../../utils/decorators/response-message.decorator'
import { PaginationDto, PaginationResponseDto } from '../../utils/dtos/pagination.dto'
import { companyContactStatus } from '../enums/companies.enums'
import { swagger } from './swagger.config'
import { CompanyContactDto } from './dto/company-contact.dto'
import { PortOfficeContactDto } from './dto/port-office-contact.dto'
import { Jwt2faAuthGuard } from '../../authentication/jwt-2fa/jwt-2fa-auth.guard'
import { AdminUsers } from '@entities/administration/admin-users/admin-users.entity'
import { GET_USER } from '../../utils/decorators/get-user.decorator'

// Adding a Swagger tag for documentation purposes
@ApiTags('Companies > Contacts')
@Controller('companies')
@UseGuards(Jwt2faAuthGuard)
@ApiCookieAuth('auth')
export class CompanyContactsController {
  // eslint-disable-next-line
  constructor(private readonly companyContactsService: CompanyContactsService) {}

  // Endpoint for creating company contact
  @core.TypedRoute.Post('contact')
  @HttpCode(HttpStatus.CREATED)
  @swagger.createCompanyContact()
  @responseMessage(HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.COMPANY_CONTACT))
  async createCompanyContact (@core.TypedBody() createCompanyContact: CompanyContactDto, @GET_USER() user: AdminUsers) {
    return await this.companyContactsService.createCompanyContact(createCompanyContact, user.id)
  }

  // Endpoint for updating company contact
  @core.TypedRoute.Put('contact/:company_contact_id')
  @swagger.updateCompanyContact()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_CONTACT))
  async updateCompanyContact (@core.TypedParam('company_contact_id') id: number, @core.TypedBody() updateCompanyContact: CompanyContactDto, @GET_USER() user: AdminUsers) {
    return await this.companyContactsService.updateCompanyContact(+id, updateCompanyContact, user.id)
  }

  // Endpoint for updating company contact status
  @core.TypedRoute.Patch('contact/status/:company_contact_id/:status')
  @swagger.updateCompanyContactStatus()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE_STATUS(KEYWORD.COMPANY_CONTACT))
  async updateCompanyContactStatus (@core.TypedParam('company_contact_id') id: number, @core.TypedParam('status') status: companyContactStatus, @GET_USER() user: AdminUsers) {
    return await this.companyContactsService.updateCompanyContactPartially(
      +id,
      {
        status
      },
      user.id
    )
  }

  // Endpoint for fetching all company contacts with pagination
  @core.TypedRoute.Get('contact/:company_id')
  @swagger.getAllCompanyContactsWithPagination()
  @responseMessage(HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.COMPANY_CONTACT))
  async getAllCompanyContactsWithPagination (@core.TypedQuery() paginationInfo: PaginationDto, @core.TypedParam('company_id') companyId: number): Promise<PaginationResponseDto> {
    return await this.companyContactsService.getAllCompanyContactsWithPagination(paginationInfo, +companyId)
  }

  // Endpoint for adding/updating port office contact information
  @core.TypedRoute.Post('port-office/contact')
  @swagger.addOrUpdatePortOfficeContact()
  @responseMessage(HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.PORT_OFFICE_CONTACT))
  async addOrUpdatePortOfficeContact (@core.TypedBody() portOfficeContact: PortOfficeContactDto, @GET_USER() user: AdminUsers) {
    return await this.companyContactsService.addOrUpdatePortOfficeContact(portOfficeContact, user.id)
  }

  // Endpoint for fetching all port office contacts with pagination
  @core.TypedRoute.Get('port-office/contact/:port_office_id')
  @swagger.getAllPortOfficeContactsWithPagination()
  @responseMessage(HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.PORT_OFFICE_CONTACT))
  async getAllPortOfficeContactsWithPagination (
    @core.TypedQuery() paginationInfo: PaginationDto,
    @core.TypedParam('port_office_id') portOfficeId: number
  ): Promise<PaginationResponseDto> {
    return await this.companyContactsService.getAllPortOfficeContactsWithPagination(paginationInfo, +portOfficeId)
  }
}
