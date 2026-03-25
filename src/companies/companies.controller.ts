import { AdminUsers } from '@entities/administration/admin-users/admin-users.entity'
import * as entity from '@entities/administration/companies'
import core from '@nestia/core'
import { Controller, HttpCode, HttpStatus } from '@nestjs/common'
import { ApiOkResponse, ApiTags } from '@nestjs/swagger'
import { HTTP_RESPONSE_MESSAGE, KEYWORD } from '../utils/constants'
import { GET_USER } from '../utils/decorators/get-user.decorator'
import { responseMessage } from '../utils/decorators/response-message.decorator'
import { PaginationDto } from '../utils/dtos/pagination.dto'
import { CompaniesService } from './companies.service'
import * as dto from './dto'
import { companyBookingAllowed, companyStatus, companyTicketFlagValues } from './enums/companies.enums'
import { CompanyResponse, CompanyWithSubContentResponse } from './interface/companies.interface'
import { swagger } from './swagger.config'
import { ColumnsConfigurationResponse } from 'src/utils/dtos/columns-configuration.dto'
import { IncentiveListQueryDto, IncentiveListResponseDto } from './dto/company-incentive.dto'

// Adding a Swagger tag for documentation purposes
@ApiTags('Companies')
@Controller('companies')
// @UseGuards(Jwt2faAuthGuard)
// @ApiCookieAuth('auth')
export class CompaniesController {
  // eslint-disable-next-line
  constructor(private readonly companiesService: CompaniesService) {}

  // Endpoint for creating company basic info
  // DEPRECATED
  @core.TypedRoute.Post()
  @HttpCode(HttpStatus.CREATED)
  @swagger.createCompanyBasicInfo()
  @responseMessage(HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.COMPANY_BASIC_INFO))
  async createCompanyBasicInfo (@core.TypedBody() createCompanyBasicInfo: dto.CompanyBasicInfoDto) {
    return await this.companiesService.createCompanyBasicInfo(createCompanyBasicInfo, 1)
  }

  // Endpoint for updating company basic info
  @core.TypedRoute.Put(':company_id')
  @swagger.updateCompanyBasicInfo()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_BASIC_INFO))
  async updateCompanyBasicInfo (@core.TypedParam('company_id') id: number, @core.TypedBody() updateCompanyBasicInfo: dto.CompanyBasicInfoDto) {
    return await this.companiesService.updateCompanyBasicInfo(+id, updateCompanyBasicInfo, 1)
  }

  // Endpoint for fetching all companies with pagination
  @core.TypedRoute.Get()
  @swagger.getAllCompaniesWithPaginationAndFilter()
  @responseMessage(HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.COMPANY))
  getAllCompaniesWithPaginationAndFilter (
    @core.TypedQuery() paginationInfo: PaginationDto,
    @GET_USER() user: AdminUsers
  ): Promise<{ companies: CompanyResponse[]; total: number; columnsConfiguration: ColumnsConfigurationResponse }> {
    return this.companiesService.getAllCompaniesWithPaginationAndFilter(paginationInfo, 1)
  }

  // Endpoint for fetching one company with with sub content
  @core.TypedRoute.Get(':company_id/with-sub-content')
  @swagger.getOneCompanyWithSubContent()
  @responseMessage(HTTP_RESPONSE_MESSAGE.FIND_ONE(KEYWORD.COMPANY_SUB_MODULES))
  async getOneCompanyWithSubContent (@core.TypedParam('company_id') companyId: number): Promise<CompanyWithSubContentResponse> {
    return this.companiesService.getOneCompanyWithSubContent({
      id: +companyId
    })
  }

  // Endpoint for fetching all companies id, name and code
  // DEPRECATED - Replaced by essential info API
  @core.TypedRoute.Get('/essential-info')
  @swagger.getAllCompaniesEssentialInfoOnly()
  @responseMessage(HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.COMPANY))
  async getAllCompaniesEssentialInfoOnly () {
    return await this.companiesService.getAllCompaniesEssentialInfoOnly()
  }

  // Endpoint for updating company status
  @core.TypedRoute.Patch('status/:company_id/:status')
  @swagger.updateCompanyStatus()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE_STATUS(KEYWORD.COMPANY))
  async updateCompanyStatus (@core.TypedParam('company_id') id: number, @core.TypedParam('status') status: companyStatus) {
    return await this.companiesService.updateCompanyPartially(
      +id,
      {
        status
      },
      1
    )
  }

  // Endpoint for updating company flag
  @core.TypedRoute.Patch('flag/:company_id/:is_show_parent_vessel')
  @swagger.updateCompanyFlag()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY))
  async updateCompanyFlag (@core.TypedParam('company_id') id: number, @core.TypedParam('is_show_parent_vessel') isShowParentVessel: boolean) {
    return await this.companiesService.updateCompanyPartially(
      +id,
      {
        is_show_parent_vessel: isShowParentVessel
      },
      1
    )
  }

  // Endpoint for updating company booking allowed status
  @core.TypedRoute.Patch('booking-allowed/:company_id/:status')
  @swagger.updateBookingAllowedStatus()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE_STATUS(KEYWORD.COMPANY_BOOKING))
  async updateBookingAllowedStatus (@core.TypedParam('company_id') id: number, @core.TypedParam('status') status: companyBookingAllowed) {
    return await this.companiesService.updateCompanyPartially(
      +id,
      {
        booking_allowed: status
      },
      1
    )
  }

  // Endpoint for creating company webcheckin
  @core.TypedRoute.Post('webcheckin')
  @swagger.createCompanyWebCheckIn()
  @HttpCode(HttpStatus.CREATED)
  @responseMessage(HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.COMPANY_WEB_CHECK_IN))
  async createCompanyWebCheckIn (@core.TypedBody() createCompanyWebCheckIn: dto.CompanyWebCheckInDto) {
    return await this.companiesService.createCompanyWebCheckIn(createCompanyWebCheckIn, 1)
  }

  // Endpoint for updating company webcheckin
  @core.TypedRoute.Put('webcheckin/:company_webcheckin_id')
  @swagger.updateCompanyWebCheckIn()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_WEB_CHECK_IN))
  async updateCompanyWebCheckIn (
    @core.TypedParam('company_webcheckin_id') id: number,
    @core.TypedBody() updateCompanyWebCheckIn: dto.CompanyWebCheckInDto,
    @GET_USER() user: AdminUsers
  ) {
    return await this.companiesService.updateCompanyWebCheckIn(+id, updateCompanyWebCheckIn, 1)
  }

  // Endpoint for creating company multi language
  @core.TypedRoute.Post('multi-language')
  @swagger.createCompanyMultiLanguage()
  @HttpCode(HttpStatus.CREATED)
  @responseMessage(HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.COMPANY_MULTI_LANGUAGE))
  async createCompanyMultiLanguage (@core.TypedBody() createCompanyMultiLanguage: dto.CompanyMultiLanguageDto) {
    return await this.companiesService.createCompanyMultiLanguage(createCompanyMultiLanguage, 1)
  }

  // Endpoint for updating company multi language
  @core.TypedRoute.Put('multi-language/:company_ml_id')
  @swagger.updateCompanyMultiLanguage()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_MULTI_LANGUAGE))
  async updateCompanyMultiLanguage (
    @core.TypedParam('company_ml_id') id: number,
    @core.TypedBody() updateCompanyMultiLanguage: dto.CompanyMultiLanguageDto,
    @GET_USER() user: AdminUsers
  ) {
    return await this.companiesService.updateCompanyMultiLanguage(+id, updateCompanyMultiLanguage, 1)
  }

  // Endpoint for updating company cancellation amendment flags
  @core.TypedRoute.Patch('cancellation-amendments-flags/:company_id')
  @swagger.updateCompanyCancellationAmendmentsFlags()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_CANCELLATION_AMENDMENT_FLAGS))
  async updateCompanyCancellationAmendmentsFlags (
    @core.TypedParam('company_id') id: number,
    @core.TypedBody() updateCancellationAmendmentsFlags: dto.CompanyCancellationAmendmentFlagsDto,
    @GET_USER() user: AdminUsers
  ) {
    return await this.companiesService.updateCompanyCancellationAmendmentsFlags(+id, updateCancellationAmendmentsFlags, 1)
  }

  // Endpoint for adding/updating company commission
  @core.TypedRoute.Post('commission')
  @swagger.addOrUpdateCompanyCommission()
  @HttpCode(HttpStatus.CREATED)
  @responseMessage(HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.COMPANY_COMMISSION))
  async addOrUpdateCompanyCommission (@core.TypedBody() companyCommissionData: dto.CompanyCommissionDto) {
    return await this.companiesService.addOrUpdateCompanyCommission(companyCommissionData, 1)
  }

  // Endpoint for adding/updating company marine traffic info
  @core.TypedRoute.Post('marine-traffic')
  @swagger.addOrUpdateCompanyMarineTraffic()
  @HttpCode(HttpStatus.CREATED)
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_MARINE_INFO))
  async addOrUpdateCompanyMarineTraffic (@core.TypedBody() companyMarineTrafficData: dto.CompanyMarineTrafficDto) {
    return await this.companiesService.addOrUpdateCompanyMarineTraffic(companyMarineTrafficData, 1)
  }

  // Endpoint for adding/updating company text
  // NOTE: Content Management has been moved to Payload CMS Admin.
  // Manual text endpoints removed to avoid duplicate sources of truth.

  // Endpoint for fetching an aggregator's companies by Aggregator ID and Company ID
  @core.TypedRoute.Get('aggregator-company')
  @swagger.getAggregatorCompanies()
  @responseMessage(HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.AGGREGATOR_COMPANY))
  async getAggregatorCompanies (@core.TypedQuery() getAggregatorCompaniesData: dto.GetAggregatorCompaniesDto) {
    return await this.companiesService.getAggregatorCompanies(getAggregatorCompaniesData)
  }

  // Delete Aggregator Company
  @core.TypedRoute.Delete('aggregator-company/:aggregator_company_id')
  @swagger.deleteAggregatorCompany()
  @responseMessage(HTTP_RESPONSE_MESSAGE.REMOVE(KEYWORD.AGGREGATOR_COMPANY))
  async deleteAggregatorCompany (@core.TypedParam('aggregator_company_id') aggregatorCompanyId: number): Promise<{}> {
    return await this.companiesService.deleteAggregatorCompany(+aggregatorCompanyId)
  }

  // Endpoint for fetching all companies
  @core.TypedRoute.Get('/aggregator-company/essential-info/:aggregator_company_id')
  @swagger.getAggregatorCompaniesEssentialInfoOnly()
  @responseMessage(HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.COMPANY))
  async getAggregatorCompaniesEssentialInfoOnly (@core.TypedParam('aggregator_company_id') aggregatorCompanyId: number): Promise<dto.GetAggregatorCompaniesEssentialInfo[]> {
    return await this.companiesService.getAggregatorCompaniesEssentialInfoOnly(aggregatorCompanyId)
  }

  // Endpoint for fetching all mapping aggregator companies
  @core.TypedRoute.Get('/mapping-aggregators')
  @swagger.getAggregatorCompanyMappings()
  @responseMessage(HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.COMPANY_MAP))
  async getAggregatorCompanyMappings (@core.TypedQuery() paginationData: PaginationDto): Promise<dto.GetAggregatorCompanyMappingResponse> {
    return await this.companiesService.getAggregatorCompanyMappings(paginationData)
  }

  // Endpoint for update mapping aggregator companies
  @core.TypedRoute.Patch('/mapping-aggregators')
  @swagger.updateAggregatorCompanyMappings()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_MAP))
  async updateAggregatorCompanyMappings (@core.TypedBody() updateAggregatorCompanyMappingData: dto.UpdateAggregatorCompaniesMapping[]): Promise<{}> {
    return await this.companiesService.updateAggregatorCompanyMappings(updateAggregatorCompanyMappingData, 1)
  }

  // Endpoint for import aggregator companies to our companies
  @core.TypedRoute.Post('/import-aggregators-companies')
  @swagger.importAggregatorsCompanies()
  @responseMessage(HTTP_RESPONSE_MESSAGE.IMPORT(KEYWORD.COMPANY))
  async importAggregatorsCompanies (@core.TypedBody() importAggregatorCompaniesData: dto.ImportAggregatorCompanies): Promise<{}> {
    return await this.companiesService.importAggregatorsCompanies(importAggregatorCompaniesData, 1)
  }

  // Endpoint for add incentive per aggregator per year
  @core.TypedRoute.Post('/incentive')
  @swagger.addCompanyIncentive()
  @responseMessage(HTTP_RESPONSE_MESSAGE.CREATE(KEYWORD.COMPANY_INCENTIVE))
  async addCompanyIncentive (@core.TypedBody() companyIncentiveData: dto.CompanyIncentiveDto): Promise<entity.CompanyIncentives> {
    return await this.companiesService.addCompanyIncentive(companyIncentiveData, 1)
  }

  /** *****************Company Photo Category routes******************/

  // Endpoint for updating company ticket flag value
  @core.TypedRoute.Patch('company-ticket-flag-value/:company_ticket_flag_id/:value')
  @swagger.updateCompanyTicketFlag()
  @responseMessage('Company status updated successfully.')
  async updateCompanyTicketFlag (
    @core.TypedParam('company_ticket_flag_id') id: number,
    @core.TypedParam('value') value: companyTicketFlagValues,
    @GET_USER() user: AdminUsers
  ): Promise<entity.CompanyTicketFlags> {
    return this.companiesService.updateCompanyTicketFlag(
      +id,
      {
        value
      },
      1
    )
  }

  // Endpoint for updating company contact status
  @core.TypedRoute.Patch('recalculate-percentage/:company_id')
  @swagger.recalculateCompanyPercentage()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_PERCENTAGE))
  async recalculateCompanyPercentage (@core.TypedParam('company_id') id: number) {
    return await this.companiesService.recalculateCompanyPercentage(+id)
  }

  // Endpoint for updating company contact status
  @core.TypedRoute.Patch('update-ticket-configuration/:company_id')
  @ApiOkResponse({ type: dto.UpdateBasicTicketConfiguration })
  @swagger.updateBasicTicketConfiguration()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY_BASIC_TICKET_CONFIGURATION))
  async updateBasicTicketConfiguration (
    @core.TypedParam('company_id') id: number,
    @core.TypedBody() updateCompanyTicketFlagDto: dto.UpdateBasicTicketConfiguration,
    @GET_USER() user: AdminUsers
  ) {
    return await this.companiesService.updateBasicTicketConfiguration(+id, updateCompanyTicketFlagDto, 1)
  }

  /**
   * List incentives for a specific company with pagination, sorting, and filters
   */
  @core.TypedRoute.Get(':company_id/incentive')
  @ApiOkResponse({ type: IncentiveListResponseDto })
  @swagger.getCompanyIncentives()
  @responseMessage(HTTP_RESPONSE_MESSAGE.FIND_ALL('Company Incentive'))
  async getCompanyIncentives (@core.TypedParam('company_id') companyId: number, @core.TypedQuery() query: IncentiveListQueryDto): Promise<IncentiveListResponseDto> {
    return this.companiesService.getCompanyIncentives(+companyId, query)
  }

  /**
   * Update an existing incentive record for a company
   */
  @core.TypedRoute.Put('incentive/:incentive_id')
  @swagger.updateCompanyIncentive()
  @ApiOkResponse({ type: dto.CompanyIncentiveDto })
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE('Company Incentive'))
  async updateCompanyIncentive (@core.TypedParam('incentive_id') incentiveId: number, @core.TypedBody() updateDto: dto.UpdateCompanyIncentiveDto): Promise<dto.CompanyIncentiveDto> {
    return this.companiesService.updateCompanyIncentive(incentiveId, updateDto)
  }

  /**
   * Update the liknoss_umbrella flag for a specific company
   */
  @core.TypedRoute.Patch(':company_id/liknoss-umbrella')
  @swagger.updateLiknossUmbrellaFlag()
  async updateLiknossUmbrellaFlag (
    @core.TypedParam('company_id') companyId: number,
    @core.TypedBody() body: dto.UpdateLiknossUmbrellaDto
  ): Promise<{ companyId: number; liknossUmbrella: boolean }> {
    return this.companiesService.updateLiknossUmbrellaFlag(+companyId, body)
  }

  /**
   * Update the is_disable_selling flag for a specific company
   */
  @core.TypedRoute.Patch(':company_id/selling-flag')
  @swagger.updateCompanySellingFlag()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.COMPANY))
  async updateCompanySellingFlag (@core.TypedParam('company_id') companyId: number, @core.TypedBody() body: dto.UpdateSellingFlagDto) {
    return await this.companiesService.updateCompanyPartially(+companyId, { is_disable_selling: body.is_disable_selling }, 1)
  }

  // CREATED TO SIMULATE REQUEST WITH THE USE OF DUMMY DATA
  // Cron sync aggregator companies
  @core.TypedRoute.Post('/aggregators/:aggregator_id/cron-sync-companies')
  @swagger.cronSyncAggregatorCompanies()
  @responseMessage(HTTP_RESPONSE_MESSAGE.SYNC(KEYWORD.AGGREGATOR_COMPANY))
  async cronSyncAggregatorCompanies (@core.TypedParam('aggregator_id') aggregatorId: number): Promise<{}> {
    return await this.companiesService.cronSyncAggregatorCompanies(aggregatorId, 1)
  }

  // Get aggregator differences list
  @core.TypedRoute.Get('/aggregator-companies/differences/list')
  @swagger.getAggregatorDifferencesList()
  @responseMessage(HTTP_RESPONSE_MESSAGE.FIND_ALL(KEYWORD.AGGREGATOR_COMPANY_DIFFERENCES))
  async getAggregatorDifferencesList (@core.TypedQuery() getAggregatorDifferencesDto: dto.GetAggregatorDifferencesDto): Promise<dto.AggregatorDifferencesListResponseDto> {
    return await this.companiesService.getAggregatorDifferencesList(getAggregatorDifferencesDto.aggregator_id)
  }

  // Unkill aggregator companies
  @core.TypedRoute.Post('/aggregator-companies/unkill')
  @swagger.unkillAggregatorCompanies()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.AGGREGATOR_COMPANY))
  async unkillAggregatorCompanies (@core.TypedBody() unkillData: dto.UnkillAggregatorCompaniesDto): Promise<{}> {
    return await this.companiesService.unkillAggregatorCompanies(unkillData, 1)
  }

  // Delete aggregator companies
  @core.TypedRoute.Post('/aggregator-companies/delete')
  @swagger.deleteAggregatorCompanies()
  @responseMessage(HTTP_RESPONSE_MESSAGE.DELETE(KEYWORD.AGGREGATOR_COMPANY))
  async deleteAggregatorCompanies (@core.TypedBody() deleteData: dto.DeleteAggregatorCompaniesDto): Promise<{}> {
    return await this.companiesService.deleteAggregatorCompanies(deleteData, 1)
  }

  // Update aggregator companies differences
  @core.TypedRoute.Patch('/aggregator-companies/update-differences-name-and-code')
  @swagger.updateAggregatorCompaniesDifferences()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.AGGREGATOR_COMPANY))
  async updateAggregatorCompaniesDifferences (@core.TypedBody() updateData: dto.UpdateAggregatorCompaniesDifferencesDto[]): Promise<{}> {
    return await this.companiesService.updateAggregatorCompaniesDifferences(updateData, 1)
  }

  // Update aggregator company
  @core.TypedRoute.Put('/aggregator-companies/:aggregator_company_id')
  @swagger.updateAggregatorCompany()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.AGGREGATOR_COMPANY))
  async updateAggregatorCompany (
    @core.TypedParam('aggregator_company_id') aggregatorCompanyId: number,
    @core.TypedBody() updateData: dto.UpdateAggregatorCompanyDto,
    @GET_USER() user: AdminUsers
  ): Promise<entity.AggregatorCompanies> {
    return await this.companiesService.updateAggregatorCompany(aggregatorCompanyId, updateData, 1)
  }

  // Update aggregator company selling status
  @core.TypedRoute.Patch('/aggregator-companies/selling-status')
  @swagger.updateAggregatorCompanySellingStatus()
  @responseMessage(HTTP_RESPONSE_MESSAGE.UPDATE(KEYWORD.AGGREGATOR_COMPANY))
  async updateAggregatorCompanySellingStatus (@core.TypedBody() updateData: dto.UpdateAggregatorCompanySellingStatusDto): Promise<{}> {
    return await this.companiesService.updateAggregatorCompanySellingStatus(updateData, 1)
  }
}
