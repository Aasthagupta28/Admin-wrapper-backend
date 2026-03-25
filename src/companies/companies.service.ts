import { AdminUsers } from '@entities/administration/admin-users/admin-users.entity'
import * as aggregatorEntity from '@entities/administration/aggregators'
import * as entity from '@entities/administration/companies'
import { ConflictException, Injectable, NotFoundException, Inject } from '@nestjs/common'
import { FindOptionsOrder, FindOptionsWhere, Not } from 'typeorm'
// import { Cron } from '@nestjs/schedule'
import { aggregatorStatus } from '../aggregators/enums/aggregators.enums'
import { HTTP_RESPONSE_MESSAGE, KEYWORD } from '../utils/constants'
import { ColumnsConfigurationResponse } from '../utils/dtos/columns-configuration.dto'
import { PaginationDto } from '../utils/dtos/pagination.dto'
import { checkIfRecordDuplicate, findRecordOrThrowError } from '../utils/functions/database.helper'
import { CompaniesRepository } from './companies.repository'
import * as dto from './dto'
import { companyStatus } from './enums/companies.enums'
import { CompanyResponse, CompanyWithSubContentResponse } from './interface/companies.interface'
import { IncentiveListQueryDto, IncentiveListResponseDto } from './dto/company-incentive.dto'
import { CommonService } from 'src/common/common.service'
import { ClientProxy } from '@nestjs/microservices'
import { lastValueFrom } from 'rxjs'
import { ConfigService } from '@nestjs/config'

@Injectable()
export class CompaniesService {
  private alertEmails: string
  private adminFrontEndUrl: string
  // eslint-disable-next-line
  constructor(
    private readonly companiesRepository: CompaniesRepository,
    private readonly commonService: CommonService,
    @Inject('RMQ_SUPPLIER_QUEUE') private rmqSupplierQueueService: ClientProxy,
    @Inject('RMQ_BULK_EMAIL_QUEUE') private rmqBulkEmailQueueService: ClientProxy,
    private readonly configService: ConfigService
  ) {
    this.alertEmails = this.configService.get('email.alertEmails') as string
    this.adminFrontEndUrl = this.configService.get('frontend.url') as string
    // setTimeout(() => {
    //   this.sendCompanyDifferencesAlertEmail(1)
    // }, 5000)
  }

  /**
   * Creates basic information for a new company in the database.
   * @param createCompanyBasicInfoDto The DTO containing basic company information to create.
   * @returns The newly created company entity.
   * DEPRECATED
   */
  async createCompanyBasicInfo (createCompanyBasicInfoDto: dto.CompanyBasicInfoDto, userId: number): Promise<entity.Companies> {
    // Check if there is a duplicate company code in the database
    const dbDuplicateCompanyCode = await this.companiesRepository.findCompanyByConditions({
      code: createCompanyBasicInfoDto.code,
      status: companyStatus.Active
    })
    if (dbDuplicateCompanyCode) {
      // Throw an exception if a company with the provided company code already exists
      throw new ConflictException('The company with the provided company code already exists in the system.')
    }
    // Create and return the new company
    const response = await this.companiesRepository.createCompanyBasicInfo(createCompanyBasicInfoDto, userId)
    return response
  }

  /**
   * Updates existing basic information for a company in the database.
   * @param id The ID of the company to update.
   * @param updateCompanyBasicInfo The DTO containing updated basic company information.
   * @returns The updated company entity.
   */
  async updateCompanyBasicInfo (id: number, updateCompanyBasicInfo: dto.CompanyBasicInfoDto, userId: number): Promise<entity.Companies> {
    // Check if there is a duplicate company code in the database excluding the current company being updated
    const dbDuplicateCompanyCode = await this.companiesRepository.findCompanyByConditions({
      code: updateCompanyBasicInfo.code,
      status: companyStatus.Active,
      id: Not(id)
    })
    if (dbDuplicateCompanyCode) {
      // Throw an exception if a company with the provided company code already exists
      throw new ConflictException('The company with the provided company code already exists in the system.')
    }
    // Update and return the company
    const response = await this.companiesRepository.updateCompanyBasicInfo(id, updateCompanyBasicInfo, userId)
    return response
  }

  /**
   * Retrieves all companies from the database with pagination.
   * @param paginationInfo The DTO containing pagination information.
   * @returns An object containing an array of companies and the total count of companies.
   */
  async getAllCompaniesWithPaginationAndFilter (
    paginationInfo: PaginationDto,
    userId: AdminUsers['id']
  ): Promise<{ companies: CompanyResponse[]; total: number; columnsConfiguration: ColumnsConfigurationResponse }> {
    const [companies, total, columnsConfiguration] = await this.companiesRepository.getAllCompaniesWithPaginationAndFilter(paginationInfo, userId)
    return { companies, total, columnsConfiguration }
  }

  /**
   * Retrieves all companies essential info only(Id, Name and Code).
   * @returns An object containing an array of companies with it's essential info.
   */
  async getAllCompaniesEssentialInfoOnly (): Promise<entity.Companies[]> {
    return this.companiesRepository.getAllCompaniesEssentialInfoOnly()
  }

  /**
   * Updates an existing company partially in the database.
   * @param id The ID of the company to update.
   * @param updateCompanyBasicInfo The DTO containing partially updated company information.
   * @returns The updated company entity.
   */
  async updateCompanyPartially (id: number, updateCompanyBasicInfo: dto.CompanyPartialDto, userId: number): Promise<entity.Companies> {
    const response = await this.companiesRepository.updateCompanyPartially(id, updateCompanyBasicInfo, userId)
    return response
  }

  /**
   * Creates a new company web check-in information in the database.
   * @param createCompanyWebCheckInDto The DTO containing company web check-in information to create.
   * @returns The newly created company web check-in entity.
   */
  async createCompanyWebCheckIn (createCompanyWebCheckInDto: dto.CompanyWebCheckInDto, userId: number): Promise<entity.CompanyWebCheckInDetails> {
    return await this.companiesRepository.createCompanyWebCheckIn(createCompanyWebCheckInDto, userId)
  }

  /**
   * Updates an existing company web check-in information in the database.
   * @param id The ID of the company web check-in information to update.
   * @param updateCompanyWebCheckIn The DTO containing updated company web check-in information.
   * @returns The updated company web check-in entity.
   */
  async updateCompanyWebCheckIn (id: number, updateCompanyWebCheckIn: dto.CompanyWebCheckInDto, userId: number): Promise<entity.CompanyWebCheckInDetails> {
    return await this.companiesRepository.updateCompanyWebCheckIn(id, updateCompanyWebCheckIn, userId)
  }

  /**
   * Creates multi-language information for a company in the database.
   * @param createCompanyMultiLanguageDto The DTO containing company multi-language information to create.
   * @returns The newly created company multi-language entity.
   */
  async createCompanyMultiLanguage (createCompanyMultiLanguageDto: dto.CompanyMultiLanguageDto, userId: number): Promise<entity.CompanyMl> {
    return await this.companiesRepository.createCompanyMultiLanguage(createCompanyMultiLanguageDto, userId)
  }

  /**
   * Updates multi-language information for a company in the database.
   * @param id The ID of the company multi-language information to update.
   * @param updateCompanyMultiLanguage The DTO containing updated company multi-language information.
   * @returns The updated company multi-language entity.
   */
  async updateCompanyMultiLanguage (id: number, updateCompanyMultiLanguage: dto.CompanyMultiLanguageDto, userId: number): Promise<entity.CompanyMl> {
    return await this.companiesRepository.updateCompanyMultiLanguage(id, updateCompanyMultiLanguage, userId)
  }

  /**
   * Updates cancellation amendments flags for a company.
   * @param id The ID of the company whose cancellation amendments flags are to be updated.
   * @param updateCompanyCancellationAmendmentFlags The DTO containing updated cancellation amendments flags information.
   * @returns A promise that resolves to the updated company multi-language entity.
   */
  async updateCompanyCancellationAmendmentsFlags (
    id: number,
    updateCompanyCancellationAmendmentFlags: dto.CompanyCancellationAmendmentFlagsDto,
    userId: number
  ): Promise<entity.Companies> {
    return await this.companiesRepository.updateCompanyCancellationAmendmentsFlags(id, updateCompanyCancellationAmendmentFlags, userId)
  }

  /**
   * Adds or updates a company commission in the database.
   * If a company commission with the provided ID exists, it updates the existing company commission.
   * If not, it adds a new company commission with the provided ID.
   * @param companyCommissionData The DTO containing company commission information.
   * @returns A promise resolving to an object containing information about the added or updated company commission.
   */
  async addOrUpdateCompanyCommission (companyCommissionData: dto.CompanyCommissionDto, userId: number): Promise<entity.CompanyCommissions> {
    await findRecordOrThrowError<entity.Companies>(this.companiesRepository.manager, entity.Companies, 'id', companyCommissionData.company_id)
    if (!companyCommissionData.id) {
      const dbCompanyCommissionDuplicate = await checkIfRecordDuplicate<entity.CompanyCommissions>(this.companiesRepository.manager, entity.CompanyCommissions, {
        company_id: companyCommissionData.company_id,
        aggregator_id: companyCommissionData.aggregator_id
      })
      if (dbCompanyCommissionDuplicate) {
        throw new ConflictException(HTTP_RESPONSE_MESSAGE.CONFLICT(KEYWORD.COMPANY_COMMISSION))
      }
    }
    return await this.companiesRepository.addOrUpdateCompanyCommission(companyCommissionData, userId)
  }

  /**
   * Adds or updates company marine traffic info in the database.
   * If a company marine traffic info with the provided ID exists, it updates the existing info.
   * If not, it adds a new company marine traffic info with the provided ID.
   * @param companyMarineTrafficData The DTO containing company marine traffic information.
   * @returns A promise resolving to an object containing information about the added or updated company marine traffic info.
   */
  async addOrUpdateCompanyMarineTraffic (companyMarineTrafficData: dto.CompanyMarineTrafficDto, userId: number): Promise<entity.CompanyMarineTrafficDetails> {
    return await this.companiesRepository.addOrUpdateCompanyMarineTraffic(companyMarineTrafficData, userId)
  }

  /**
   * Adds or updates a company text in the database.
   * If a company text with the provided ID exists, it updates the existing company text.
   * If not, it adds a new company text with the provided ID.
   * @param companyTextData The DTO containing company text information.
   * @returns A promise resolving to an object containing information about the added or updated company text.
   */
  // NOTE: Content Management has been moved to Payload CMS Admin.
  // Manual company text methods removed to avoid duplicate sources of truth.

  /**
   * Get one or all aggregator companies by aggregator ID and company ID from the database with pagination.
   * @param getAggregatorCompaniesData The DTO containing aggregator company data to get.
   * @returns The aggregator company entities.
   */
  async getAggregatorCompanies (getAggregatorCompaniesData: dto.GetAggregatorCompaniesDto): Promise<dto.GetAggregatorCompaniesWithAlreadyImportedDataResponseDto> {
    // Check if the aggregator exists in the database
    if (getAggregatorCompaniesData.aggregator_id) {
      await findRecordOrThrowError<aggregatorEntity.Aggregators>(this.companiesRepository.manager, aggregatorEntity.Aggregators, 'id', getAggregatorCompaniesData.aggregator_id, {
        status: aggregatorStatus.Active
      })
    }

    // Check if the company exists in the database
    if (getAggregatorCompaniesData.company_id) {
      await findRecordOrThrowError<entity.Companies>(this.companiesRepository.manager, entity.Companies, 'id', getAggregatorCompaniesData.company_id, {
        status: companyStatus.Active
      })
    }

    return await this.companiesRepository.getAggregatorCompanies(getAggregatorCompaniesData)
  }

  async deleteAggregatorCompany (aggregatorCompanyId: number): Promise<{}> {
    const dbAggregatorCompany = await findRecordOrThrowError<entity.AggregatorCompanies>(this.companiesRepository.manager, entity.AggregatorCompanies, 'id', aggregatorCompanyId)
    const response = await this.companiesRepository.deleteAggregatorCompany(dbAggregatorCompany)
    return response
  }

  /**
   * Retrieves companies associated with a specified aggregator ID if provided.
   * If no aggregator ID is provided, fetches all companies.
   * @param aggregatorId The optional ID of the aggregator.
   * @returns A list of companies associated with the given aggregator ID, or all companies if no ID is provided.
   */
  async getAggregatorCompaniesEssentialInfoOnly (aggregatorCompanyId?: number): Promise<dto.GetAggregatorCompaniesEssentialInfo[]> {
    return await this.companiesRepository.getAggregatorCompaniesEssentialInfoOnly(aggregatorCompanyId)
  }

  /**
   * Retrieves the mappings between companies and aggregators with pagination support.
   * If a company ID is provided, verifies its existence before fetching mappings.
   * @param paginationData The pagination data for retrieving a specific page of mappings.
   * @returns The mappings between companies and aggregators based on the provided pagination data and company ID.
   */
  async getAggregatorCompanyMappings (paginationData: PaginationDto): Promise<dto.GetAggregatorCompanyMappingResponse> {
    return await this.companiesRepository.getAggregatorCompanyMappings(paginationData)
  }

  /**
   * Updates the mappings between companies and aggregators.
   * @param updateAggregatorCompanyMappingData The data containing updates to the mappings.
   * @returns An empty object upon successful update of the mappings.
   */
  async updateAggregatorCompanyMappings (updateAggregatorCompanyMappingData: dto.UpdateAggregatorCompaniesMapping[], userId: number): Promise<{}> {
    const response = await this.companiesRepository.updateAggregatorCompanyMappings(updateAggregatorCompanyMappingData, userId)
    return response
  }

  /**
   * Imports aggregators companies using provided data.
   * @param importAggregatorCompaniesData The data containing information to import aggregators companies.
   * @returns An empty object upon successful import of the aggregators companies.
   */
  async importAggregatorsCompanies (importAggregatorCompaniesData: dto.ImportAggregatorCompanies, userId: number): Promise<{}> {
    const response = await this.companiesRepository.importAggregatorsCompanies(importAggregatorCompaniesData, userId)
    return response
  }

  /**
   * Adds a new company incentive using provided data.
   * @param addCompanyIncentiveData The data containing information to add a company incentive.
   * @returns An empty object upon successful addition of the company incentive.
   */
  async addCompanyIncentive (addCompanyIncentiveData: dto.CompanyIncentiveDto, userId: number): Promise<entity.CompanyIncentives> {
    await findRecordOrThrowError<entity.Companies>(this.companiesRepository.manager, entity.Companies, 'id', addCompanyIncentiveData.company_id)
    return await this.companiesRepository.addCompanyIncentive(addCompanyIncentiveData, userId)
  }

  /**
   * Retrieves a paginated list of all company contacts from the database.
   * @param paginationInfo The DTO containing pagination information.
   * @returns A paginated list of company contacts.
   */
  async getOneCompanyWithSubContent (options: FindOptionsWhere<entity.Companies>): Promise<CompanyWithSubContentResponse> {
    const company = await this.companiesRepository.findOne({ where: options, relations: ['company_marine_traffic'] })

    if (!company) {
      throw new NotFoundException('Company not found!')
    }

    const where = { company_id: company.id }
    const skip = 0
    const take = 10
    const order: FindOptionsOrder<any> = { id: 'DESC' }

    const [companyCommissions, companyIncentives, companyStamps, companyContacts] = await Promise.all([
      this.companiesRepository.findAllWithPagination(entity.CompanyCommissions, where, skip, take, order),
      this.companiesRepository.findAllWithPagination(entity.CompanyIncentives, where, skip, take, order),
      this.companiesRepository.findAllWithPagination(entity.CompanyStamps, { ...where }, skip, take, order),
      this.companiesRepository.findAllWithPagination(entity.CompanyContacts, where, skip, take, order)
    ])

    const companyMarineTrafficData = await this.companiesRepository.findMarineTrafficByCompany(company.id)
    return {
      company,
      company_commissions: companyCommissions,
      company_incentives: companyIncentives,
      company_stamps: companyStamps,
      company_contacts: companyContacts,
      company_marine_traffic_details: companyMarineTrafficData
    }
  }

  /**
   * Updates an existing company partially in the database.
   * @param id The ID of the company to update.
   * @param updateCompanyTicketFlagDto The DTO containing the company ticket flag information to update.
   * @returns The updated company entity.
   */
  async updateCompanyTicketFlag (id: number, updateCompanyTicketFlagDto: dto.UpdateCompanyTicketFlagDto, userId: number): Promise<entity.CompanyTicketFlags> {
    return await this.companiesRepository.updateCompanyTicketFlag(id, updateCompanyTicketFlagDto, userId)
  }

  /**
   * Updates an existing company's percentage in the database.
   * @param id The ID of the company to update.
   * @returns The updated company entity.
   */
  async recalculateCompanyPercentage (id: number): Promise<any> {
    return await this.companiesRepository.reCalculateCompanyModulePercentage(id)
  }

  /**
   * Updates an existing company partially in the database.
   * @param id The ID of the company to update.
   * @param updateCompanyBasicTicketConfigurationDto The DTO containing the company ticket basic configuration information to update.
   * @returns The updated company entity.
   */
  async updateBasicTicketConfiguration (id: number, updateBasicTicketConfiguration: dto.UpdateBasicTicketConfiguration, userId: number): Promise<Partial<entity.Companies> | null> {
    return await this.companiesRepository.updateBasicTicketConfiguration(id, updateBasicTicketConfiguration, userId)
  }

  /**
   * List incentives for a specific company with pagination, sorting, and filters
   */
  async getCompanyIncentives (companyId: number, query: IncentiveListQueryDto): Promise<IncentiveListResponseDto> {
    return this.companiesRepository.getCompanyIncentives(companyId, query)
  }

  /**
   * Update an existing incentive record for a company
   */
  async updateCompanyIncentive (incentiveId: number, updateDto: dto.UpdateCompanyIncentiveDto): Promise<dto.CompanyIncentiveDto> {
    return this.companiesRepository.updateCompanyIncentive(incentiveId, updateDto)
  }

  /**
   * Update the liknoss_umbrella flag for a specific company
   */
  async updateLiknossUmbrellaFlag (companyId: number, body: dto.UpdateLiknossUmbrellaDto): Promise<{ companyId: number; liknossUmbrella: boolean }> {
    // Validate company exists
    await findRecordOrThrowError(this.companiesRepository.manager, entity.Companies, 'id', companyId)
    // Update only the liknoss_umbrella field
    await this.companiesRepository.updateLiknossUmbrellaFlag(companyId, body.liknoss_umbrella)
    return { companyId, liknossUmbrella: body.liknoss_umbrella }
  }

  /**
   * Sync aggregator companies via cron
   * @param aggregatorId The ID of the aggregator to sync companies for
   * @param userId The ID of the user performing the sync
   * @returns An empty object upon successful sync
   */
  // eslint-disable-next-line
  // @Cron('0 9 * * *', { timeZone: 'Europe/Athens' })
  async cronSyncAggregatorCompanies (aggregatorId: number, userId: number): Promise<{}> {
    // get companies from supplier micro-service
    const liknosApiCompanies: any = await lastValueFrom(
      this.rmqSupplierQueueService.send(
        {
          cmd: 'liknos/companies'
        },
        {}
      )
    )
    const response = await this.companiesRepository.cronSyncAggregatorCompanies(aggregatorId, liknosApiCompanies?.result || [], userId)
    // send email
    this.sendCompanyDifferencesAlertEmail(aggregatorId)
    return response
  }

  /**
   * Get aggregator differences list
   * @param aggregatorId The ID of the aggregator to get differences for
   * @returns The differences list response
   */
  async getAggregatorDifferencesList (aggregatorId: number): Promise<dto.AggregatorDifferencesListResponseDto> {
    return await this.companiesRepository.getAggregatorDifferencesList(aggregatorId)
  }

  /**
   * Unkill aggregator companies
   * @param unkillData The DTO containing aggregator company IDs to unkill
   * @param userId The ID of the user performing the action
   * @returns An empty object upon successful unkill
   */
  async unkillAggregatorCompanies (unkillData: dto.UnkillAggregatorCompaniesDto, userId: number): Promise<{}> {
    const response = await this.companiesRepository.unkillAggregatorCompanies(unkillData, userId)
    return response
  }

  /**
   * Delete aggregator companies
   * @param deleteData The DTO containing aggregator company IDs to delete
   * @param userId The ID of the user performing the action
   * @returns An empty object upon successful deletion
   */
  async deleteAggregatorCompanies (deleteData: dto.DeleteAggregatorCompaniesDto, userId: number): Promise<{}> {
    const response = await this.companiesRepository.deleteAggregatorCompanies(deleteData.aggregator_company_ids, userId)
    return response
  }

  /**
   * Update aggregator companies differences
   * @param updateData The DTO containing aggregator company IDs to update
   * @param userId The ID of the user performing the action
   * @returns An empty object upon successful update
   */
  async updateAggregatorCompaniesDifferences (updateData: dto.UpdateAggregatorCompaniesDifferencesDto[], userId: number): Promise<{}> {
    const response = await this.companiesRepository.updateAggregatorCompaniesDifferences(updateData, userId)
    return response
  }

  /**
   * Update aggregator company name and code
   * @param aggregatorCompanyId The ID of the aggregator company to update
   * @param updateData The DTO containing new name and code
   * @param userId The ID of the user performing the action
   * @returns The updated aggregator company entity
   */
  async updateAggregatorCompany (aggregatorCompanyId: number, updateData: dto.UpdateAggregatorCompanyDto, userId: number): Promise<entity.AggregatorCompanies> {
    const response = await this.companiesRepository.updateAggregatorCompany(aggregatorCompanyId, updateData, userId)
    return response
  }

  /**
   * Update aggregator company selling status
   * @param updateData The DTO containing aggregator company IDs and their selling status
   * @param userId The ID of the user performing the action
   * @returns An empty object upon successful update
   */
  async updateAggregatorCompanySellingStatus (updateData: dto.UpdateAggregatorCompanySellingStatusDto, userId: number): Promise<{}> {
    return await this.companiesRepository.updateAggregatorCompanySellingStatus(updateData.companies, userId)
  }

  async sendCompanyDifferencesAlertEmail (aggregatorId: number) {
    const normalizeString = (str: string) => str.toLowerCase().replace(/\s+/g, '').trim()
    const aggregatorDifferencesList = await this.companiesRepository.getAggregatorDifferencesList(aggregatorId)

    // Generate table rows for each section
    const unkillRows = aggregatorDifferencesList.unkill_aggregator_companies
      .map(
        (company) => `
                <tr>
                  <td style="border:1px solid #e5e7eb;">${company.name}</td>
                  <td style="border:1px solid #e5e7eb;">${company.code}</td>
                </tr>`
      )
      .join('')

    const deletedRows = aggregatorDifferencesList.deleted_aggregator_companies
      .map(
        (company) => `
                <tr>
                  <td style="border:1px solid #e5e7eb;">${company.name}</td>
                  <td style="border:1px solid #e5e7eb;">${company.code}</td>
                </tr>`
      )
      .join('')

    const differencesRows = aggregatorDifferencesList.differences_aggregator_companies
      .map((company) => {
        const nameDiffers = normalizeString(company.current_name) !== normalizeString(company.new_name)
        const codeDiffers = normalizeString(company.current_code) !== normalizeString(company.new_code)

        return `
                <tr>
                  <td style="border:1px solid #e5e7eb; ${nameDiffers ? 'background:#fee2e2;' : ''}">${company.current_name}</td>
                  <td style="border:1px solid #e5e7eb; ${codeDiffers ? 'background:#fee2e2;' : ''}">${company.current_code}</td>
                  <td style="border:1px solid #e5e7eb; ${nameDiffers ? 'background:#fee2e2;' : ''}">${company.new_name}</td>
                  <td style="border:1px solid #e5e7eb; ${codeDiffers ? 'background:#fee2e2;' : ''}">${company.new_code}</td>
                </tr>`
      })
      .join('')

    if (!unkillRows.length && !differencesRows.length && !deletedRows.length) {
      return
    }

    const emailPayload = {
      email: this.alertEmails,
      isAddBcc: false,
      isAddReplyTo: false,
      website: 'fig',
      subject: 'Action Needed: Aggregator Company Differences Found',
      body: `
      <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Aggregator Company Differences Alert</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f6f8; font-family:Arial, Helvetica, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="padding:20px;">
    <tr>
      <td align="center">

        <!-- Main Container -->
        <table width="800" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:6px; overflow:hidden;">

          <!-- Header -->
          <tr>
            <td style="background:#1f2937; color:#ffffff; padding:20px;">
              <h2 style="margin:0; font-size:20px;">Aggregator Company Differences Alert</h2>
              <p style="margin:6px 0 0; font-size:13px; color:#d1d5db;">
                Latest comparison based on CRON fetch
              </p>
            </td>
          </tr>

          <!-- Summary -->
          <tr>
            <td style="padding:20px;">
              <p style="margin:0; font-size:14px; color:#374151;">
                Differences were detected between the latest aggregator API data and the records stored in the database.
                Please review the sections below to take appropriate action.
              </p>
            </td>
          </tr>

          <!-- SECTION 1 -->
          <tr>
            <td style="padding:20px; border-top:1px solid #e5e7eb;">
              <h3 style="margin:0 0 10px; font-size:16px; color:#111827;">
                🟢 Section 1: Unkill Aggregator Companies
              </h3>

              <p style="margin:0 0 10px; font-size:13px; color:#4b5563;">
                Companies fetched from the aggregator API that already exist in DB but are currently marked as deleted/killed.
              </p>

              <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse; font-size:13px;">
                <tr style="background:#f3f4f6; text-align:left;">
                  <th style="border:1px solid #e5e7eb;">Company Name</th>
                  <th style="border:1px solid #e5e7eb;">Company Code</th>
                </tr>
                ${unkillRows}
              </table>

              <p style="margin:12px 0 0; font-size:13px;">
                <strong>Total Found:</strong> ${aggregatorDifferencesList.unkill_aggregator_companies.length}
              </p>
            </td>
          </tr>

          <!-- SECTION 2 -->
          <tr>
            <td style="padding:20px; border-top:1px solid #e5e7eb;">
              <h3 style="margin:0 0 10px; font-size:16px; color:#111827;">
                🔴 Section 2: Deleted Aggregator Companies
              </h3>

              <p style="margin:0 0 10px; font-size:13px; color:#4b5563;">
                Companies that exist in the database but were not returned by the latest CRON API fetch.
              </p>

              <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse; font-size:13px;">
                <tr style="background:#fef2f2; text-align:left;">
                  <th style="border:1px solid #e5e7eb;">Company Name</th>
                  <th style="border:1px solid #e5e7eb;">Company Code</th>
                </tr>
                ${deletedRows}
              </table>

              <p style="margin:12px 0 0; font-size:13px;">
                <strong>Total Found:</strong> ${aggregatorDifferencesList.deleted_aggregator_companies.length}
              </p>
            </td>
          </tr>

          <!-- SECTION 3 -->
          <tr>
            <td style="padding:20px; border-top:1px solid #e5e7eb;">
              <h3 style="margin:0 0 10px; font-size:16px; color:#111827;">
                🟡 Section 3: Name / Code Differences
              </h3>

              <p style="margin:0 0 10px; font-size:13px; color:#4b5563;">
                Companies where the name or code differs between the database and the latest API response.
              </p>

              <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse; font-size:13px;">
                <tr style="background:#fff7ed; text-align:left;">
                  <th style="border:1px solid #e5e7eb;">Name (DB)</th>
                  <th style="border:1px solid #e5e7eb;">Code (DB)</th>
                  <th style="border:1px solid #e5e7eb;">Name (API)</th>
                  <th style="border:1px solid #e5e7eb;">Code (API)</th>
                </tr>
                ${differencesRows}
              </table>

              <p style="margin:12px 0 0; font-size:13px;">
                <strong>Total Found:</strong> ${aggregatorDifferencesList.differences_aggregator_companies.length}
              </p>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td align="center" style="padding:25px; background:#f9fafb; border-top:1px solid #e5e7eb;">
              <a href="${this.adminFrontEndUrl}"
                 style="background:#2563eb; color:#ffffff; text-decoration:none; padding:12px 20px; border-radius:4px; font-size:14px;">
                Review in Admin Panel
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:15px; font-size:12px; color:#6b7280; text-align:center;">
              This is an automated notification generated after the latest CRON execution.
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>

`
    }
    await this.sendEmail(emailPayload)
  }

  async sendEmail (emailPayload: { email: string; website: string; subject: string; body: string }) {
    await lastValueFrom(this.rmqBulkEmailQueueService.send('send-email', emailPayload))
  }
}
