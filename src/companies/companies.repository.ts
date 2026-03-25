import { AdminUsers } from '@entities/administration/admin-users/admin-users.entity'
import * as aggregatorEntity from '@entities/administration/aggregators'
import { ModulePercentages } from '@entities/administration/common/module-percentage.entity'
import * as entity from '@entities/administration/companies'
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import { InjectDataSource } from '@nestjs/typeorm'
import { DataSource, DeepPartial, FindOptionsWhere, In, Not, ObjectLiteral, Repository } from 'typeorm'
import { softDeleteStatus } from '../common/enums/common.enums'
import { ColumnsConfigurationResponse } from '../utils/dtos/columns-configuration.dto'
import { PaginationDto } from '../utils/dtos/pagination.dto'
import { companySubModules, modules } from '../utils/enums/modules.enum'
import { ColumnsConfigurationUtility } from '../utils/functions/columns-configuration.helper'
import {
  calculateAndUpdateModulePercentage,
  checkSubModuleDataExistence,
  findRecordOrThrowError,
  getSortingObject,
  updateModulePercentages
} from '../utils/functions/database.helper'
import * as companyFieldConstants from './constants/company-module-field.constants'
import * as dto from './dto'
import { CompanyResponse, LiknosApiCompanies } from './interface/companies.interface'
import { IncentiveListQueryDto, IncentiveListResponseDto, CompanyIncentiveDto } from './dto/company-incentive.dto'
import { CompanyIncentives } from '@entities/administration/companies/company-incentives.entity'

@Injectable()
export class CompaniesRepository extends Repository<entity.Companies> {
  constructor (
    @InjectDataSource('administration_database')
    readonly dataSource: DataSource,
    readonly columnsConfigurationUtility: ColumnsConfigurationUtility
  ) {
    super(entity.Companies, dataSource.createEntityManager())
  }

  /**
   * Creates new company basic information in the database.
   * @param createCompanyBasicInfoDto The DTO containing basic company information.
   * @returns The newly created company entity.
   */
  async createCompanyBasicInfo (createCompanyBasicInfoDto: dto.CompanyBasicInfoDto, userId: number): Promise<entity.Companies> {
    delete createCompanyBasicInfoDto.company_ticket_flags

    const response = await this.save(createCompanyBasicInfoDto as DeepPartial<entity.Companies>)
    await calculateAndUpdateModulePercentage(
      this.manager,
      createCompanyBasicInfoDto,
      companyFieldConstants.companyData,
      companySubModules.CompanyData,
      response.id,
      false // isSubModule
    )

    return response
  }

  /**
   * Updates existing company basic information in the database.
   * @param id The ID of the company to update.
   * @param updateCompanyBasicInfo The DTO containing updated basic company information.
   * @returns The updated company entity.
   */
  async updateCompanyBasicInfo (id: number, updateCompanyBasicInfo: dto.CompanyBasicInfoDto, userId: number): Promise<entity.Companies> {
    const { company_ticket_flags: companyTicketFlags = null, ...updateDto } = updateCompanyBasicInfo

    const dbCompany = await findRecordOrThrowError(this.manager, entity.Companies, 'id', id)

    Object.keys(updateDto).forEach((property) => {
      dbCompany[property] = updateDto[property]
    })
    dbCompany.updated_by = userId
    dbCompany.is_new = false

    const response = await this.save(dbCompany)
    await updateModulePercentages(this.manager, companySubModules.CompanyData, response.id, 10)

    // Check if company_ticket_flags array exists and has elements
    if (companyTicketFlags?.length) {
      // Extract all company_ticket_flag_id values from company_ticket_flags array, filter out null or undefined values
      const ids = companyTicketFlags.map((a) => a?.company_ticket_flag_id).filter(Boolean)

      // Fetch records from the database that match the extracted IDs and current company_id
      const recordsToUpdate = await this.manager.find(entity.CompanyTicketFlags, {
        where: { id: In(ids), company_id: id }
      })

      // Prepare updated records with values from company_ticket_flags
      response.company_ticket_flags = await this.manager.save(
        entity.CompanyTicketFlags,
        recordsToUpdate.map((record) => ({
          ...record,
          updated_by: userId,
          // Update each record's value field with corresponding value from company_ticket_flags
          value: companyTicketFlags.find((a) => a.company_ticket_flag_id === record.id)?.value
        }))
      )
    }

    await calculateAndUpdateModulePercentage(
      this.manager,
      updateCompanyBasicInfo,
      companyFieldConstants.companyData,
      companySubModules.CompanyData,
      response.id,
      false // isSubModule
    )

    return response
  }

  /**
   * Retrieves paginated list of all companies.
   * @param page The page number.
   * @param limit The maximum number of items per page.
   * @returns An array containing companies and the total count of companies.
   */
  async getAllCompaniesWithPaginationAndFilter (paginationInfo: PaginationDto, userId: AdminUsers['id']): Promise<[CompanyResponse[], number, ColumnsConfigurationResponse]> {
    const { columnsConfiguration, allowedColumns } = await this.columnsConfigurationUtility.getColumnsConfiguration(modules.Company, userId)

    const relations = ['aggregator_company_mappings', 'aggregator_company_mappings.aggregator_company', 'aggregator_company_mappings.aggregator_company.aggregator']
    const { page = 1, limit: take = 10, sort_type: sortType = 'desc', sort_column: sortColumn = 'id' } = paginationInfo
    const skip = (page - 1) * take
    const order: any = {
      is_new: 'DESC',
      status: 'DESC',
      ...getSortingObject(sortColumn ?? 'id', sortType ?? 'desc')
    }

    const [companies, total] = (await this.findAndCount({ order, take, skip, relations })) as [CompanyResponse[], number]

    const modulePercentages = await this.manager.find(ModulePercentages, {
      relations: ['module'], // Specify the relationship to be eager loaded
      where: {
        module: {
          name: In(Object.values(companySubModules))
        },
        entity_id: In(companies.map((e) => e.id))
      }
    })

    // Access all fields from 'vessels' along with 'company_name'
    companies.forEach((company) => {
      company.percentage = 0
      company.percentage_info = {
        company_data: '0',
        company_contacts: '0',
        company_stamps: '0',
        company_marine_traffic_info: '0',
        // company_web_checkin_info: '0',
        company_commission: '0'
        // company_cancellation_amendment_flags: '0'
      }
      const vesModulePercentage = modulePercentages.filter((e) => e.entity_id === company.id)

      const rawCommission = vesModulePercentage.find((e) => e.module?.name === companySubModules.CompanyCommission)?.percentage_filled ?? 0
      const rawIncentive = vesModulePercentage.find((e) => e.module?.name === companySubModules.CompanyIncentives)?.percentage_filled ?? 0
      const commissionModulePercentage = parseInt(rawCommission.toString()) === 100 ? 100 : 0
      const incentiveModulePercentage = parseInt(rawIncentive.toString()) === 100 ? 100 : 0
      const totalCommissionIncentivePercentage =
        commissionModulePercentage === 100 && incentiveModulePercentage === 100 ? 100 : commissionModulePercentage + incentiveModulePercentage
      if (vesModulePercentage.length) {
        company.percentage_info.company_data = vesModulePercentage.find((e) => e.module?.name === companySubModules.CompanyData)?.percentage_filled?.toString() ?? '0'
        company.percentage_info.company_contacts = vesModulePercentage.find((e) => e.module?.name === companySubModules.CompanyContact)?.percentage_filled?.toString() ?? '0'
        company.percentage_info.company_stamps = vesModulePercentage.find((e) => e.module?.name === companySubModules.CompanyStamp)?.percentage_filled?.toString() ?? '0'
        company.percentage_info.company_marine_traffic_info =
          vesModulePercentage.find((e) => e.module?.name === companySubModules.CompanyMarineTrafficInfo)?.percentage_filled?.toString() ?? '0'
        // company.percentage_info.company_web_checkin_info =
        //   vesModulePercentage.find((e) => e.module?.name === companySubModules.CompanyWebCheckInInfo)?.percentage_filled?.toString() ?? '0'
        company.percentage_info.company_commission = totalCommissionIncentivePercentage.toString() ?? '0'
        // company.percentage_info.company_cancellation_amendment_flags =
        //   vesModulePercentage.find((e) => e.module?.name === companySubModules.CompanyCancellationAmendmentsFlags)?.percentage_filled?.toString() ?? '0'
        company.percentage =
          (Object.values(company.percentage_info).reduce((acc: number, val: string) => acc + parseFloat(val), 0) as number) / Object.keys(company.percentage_info).length
      }
      // adding dynamic columns values here
      if (company?.aggregator_company_mappings?.length) {
        company.aggregator_company_mappings = company?.aggregator_company_mappings?.filter((m) => {
          const allowedAggregatorCode = allowedColumns?.dynamic?.aggregator_code || []
          return allowedAggregatorCode.some((a: string) => a === m?.aggregator_company?.aggregator?.name)
        })
      }
    })
    return [companies, total, columnsConfiguration]
  }

  /**
   * Retrieves all companies essential info only(Id, Name and Code).
   * @returns An object containing an array of companies with it's essential info.
   */
  async getAllCompaniesEssentialInfoOnly (): Promise<entity.Companies[]> {
    const companies = await this.find({
      where: { status: softDeleteStatus.Active },
      order: {
        name: 'ASC'
      },
      select: ['id', 'name', 'code']
    })
    return companies
  }

  /**
   * Partially updates an existing company's information.
   * @param id The ID of the company to update.
   * @param companyInfoToUpdate The DTO containing the partial company information to update.
   * @returns The updated company entity.
   */
  async updateCompanyPartially (id: number, companyInfoToUpdate: dto.CompanyPartialDto, userId: number): Promise<entity.Companies> {
    const dbCompany = await findRecordOrThrowError(this.manager, entity.Companies, 'id', id)

    Object.keys(companyInfoToUpdate).forEach((property) => {
      dbCompany[property] = companyInfoToUpdate[property]
    })

    await calculateAndUpdateModulePercentage(
      this.manager,
      companyInfoToUpdate,
      companyFieldConstants.companyData,
      companySubModules.CompanyData,
      id,
      false // isSubModule
    )

    dbCompany.created_by = userId
    dbCompany.is_new = false
    return await this.save(dbCompany)
  }

  /**
   * Finds a company by specified conditions.
   * @param conditions The conditions to search for.
   * @returns The company entity if found, otherwise null.
   */
  async findCompanyByConditions (conditions: object): Promise<entity.Companies | null> {
    const dbCompany = await this.findOne({ where: conditions })
    return dbCompany
  }

  /**
   * Creates a new company web check-in information in the database.
   * @param createCompanyWebCheckInDto The DTO containing company web check-in information.
   * @returns The newly created company web check-in entity.
   */
  async createCompanyWebCheckIn (createCompanyWebCheckInDto: dto.CompanyWebCheckInDto, userId: number): Promise<entity.CompanyWebCheckInDetails> {
    const dbCompanyWebCheckIn = this.manager.create(entity.CompanyWebCheckInDetails, createCompanyWebCheckInDto)
    const response = await this.manager.save(entity.CompanyWebCheckInDetails, { ...dbCompanyWebCheckIn, created_by: userId })
    await updateModulePercentages(this.manager, companySubModules.CompanyWebCheckInInfo, createCompanyWebCheckInDto.company_id, 100)
    return response
  }

  /**
   * Updates an existing company web check-in information in the database.
   * @param id The ID of the company web check-in information to update.
   * @param updateCompanyWebCheckIn The DTO containing updated company web check-in information.
   * @returns The updated company web check-in entity.
   */
  async updateCompanyWebCheckIn (id: number, updateCompanyWebCheckIn: dto.CompanyWebCheckInDto, userId: number): Promise<entity.CompanyWebCheckInDetails> {
    const dbCompanyWebCheckIn = await findRecordOrThrowError<entity.CompanyWebCheckInDetails>(this.manager, entity.CompanyWebCheckInDetails, 'id', id)

    Object.keys(updateCompanyWebCheckIn).forEach((property) => {
      dbCompanyWebCheckIn[property] = updateCompanyWebCheckIn[property]
    })
    dbCompanyWebCheckIn.updated_by = userId
    return await this.manager.save(entity.CompanyWebCheckInDetails, dbCompanyWebCheckIn)
  }

  /**
   * Creates multi-language information for a company in the database.
   * @param createCompanyMultiLanguageDto The DTO containing multi-language information for a company.
   * @returns The newly created multi-language company entity.
   */
  async createCompanyMultiLanguage (createCompanyMultiLanguageDto: dto.CompanyMultiLanguageDto, userId: number): Promise<entity.CompanyMl> {
    // check if record already exist with requested company_id and language_id
    const dbDuplicateCompanyMultiLanguage = await this.manager.existsBy(entity.CompanyMl, {
      company_id: createCompanyMultiLanguageDto.company_id,
      language_id: createCompanyMultiLanguageDto.language_id
    })
    if (dbDuplicateCompanyMultiLanguage) {
      throw new ConflictException('Database record already exist!')
    }

    const dbCompanyMultiLanguage = this.manager.create(entity.CompanyMl, createCompanyMultiLanguageDto)
    return await this.manager.save(entity.CompanyMl, { ...dbCompanyMultiLanguage, created_by: userId })
  }

  /**
   * Updates multi-language information for an existing company in the database.
   * @param id The ID of the company multi-language information to update.
   * @param updateCompanyMultiLanguage The DTO containing updated multi-language information for a company.
   * @returns The updated multi-language company entity.
   */
  async updateCompanyMultiLanguage (id: number, updateCompanyMultiLanguage: dto.CompanyMultiLanguageDto, userId: number): Promise<entity.CompanyMl> {
    const dbCompanyMultiLanguage = await findRecordOrThrowError<entity.CompanyMl>(this.manager, entity.CompanyMl, 'company_ml_id', id)

    Object.keys(updateCompanyMultiLanguage).forEach((property) => {
      dbCompanyMultiLanguage[property] = updateCompanyMultiLanguage[property]
    })
    await updateModulePercentages(this.manager, companySubModules.CompanyCancellationAmendmentsFlags, id, 100)
    return await this.manager.save(entity.CompanyMl, { ...dbCompanyMultiLanguage, updated_by: userId })
  }

  /**
   * Updates cancellation amendments flags for a company in the database.
   * @param id The ID of the company whose cancellation amendments flags are to be updated.
   * @param updateCompanyCancellationAmendmentFlags The DTO containing updated cancellation amendments flags information.
   * @returns A promise that resolves to the updated company multi-language entity.
   */
  async updateCompanyCancellationAmendmentsFlags (
    id: number,
    updateCompanyCancellationAmendmentFlags: dto.CompanyCancellationAmendmentFlagsDto,
    userId: number
  ): Promise<entity.Companies> {
    // Check if the company record exists in the database
    const dbCompany = await findRecordOrThrowError<entity.Companies>(this.manager, entity.Companies, 'id', id)

    // Update each property of the company with the corresponding value from the DTO
    Object.keys(updateCompanyCancellationAmendmentFlags).forEach((property) => {
      dbCompany[property] = updateCompanyCancellationAmendmentFlags[property]
    })

    await updateModulePercentages(this.manager, companySubModules.CompanyCancellationAmendmentsFlags, id, 100)

    // Save the updated company entity in the database
    return await this.save({ ...dbCompany, updated_by: userId, is_new: false })
  }

  /**
   * Adds or updates a company commission in the database.
   * If a company commission with the provided ID exists, it updates the existing company commission.
   * If not, it adds a new company commission with the provided ID.
   * @param companyCommissionData The DTO containing company commission information.
   * @returns A promise resolving to an object containing information about the added or updated company commission.
   */
  async addOrUpdateCompanyCommission (companyCommissionData: dto.CompanyCommissionDto, userId: number): Promise<entity.CompanyCommissions> {
    // Initialize response object
    let response: entity.CompanyCommissions

    // If company commission ID is provided, update existing company commission
    if (companyCommissionData.id) {
      // Retrieve existing company commission from database
      const dbCompanyCommission = await findRecordOrThrowError<entity.CompanyCommissions>(this.manager, entity.CompanyCommissions, 'id', companyCommissionData.id)

      // Update company commission properties with data from DTO
      Object.keys(companyCommissionData).forEach((property) => {
        dbCompanyCommission[property] = companyCommissionData[property]
      })

      // Save updated company commission
      response = await this.manager.save(entity.CompanyCommissions, { ...dbCompanyCommission, updated_by: userId })
    } else {
      // If company commission ID is not provided, create a new company commission
      const newCompanyCommission = this.manager.create(entity.CompanyCommissions, companyCommissionData)

      // Save the new company commission
      response = await this.manager.save(entity.CompanyCommissions, { ...newCompanyCommission, created_by: userId })
    }

    await updateModulePercentages(this.manager, companySubModules.CompanyCommission, companyCommissionData.company_id, 10)

    await calculateAndUpdateModulePercentage(
      this.manager,
      companyCommissionData,
      companyFieldConstants.companyCommission,
      companySubModules.CompanyCommission,
      companyCommissionData.company_id,
      false // isSubModule
    )
    // Return the response object containing information about the added or updated company commission
    return response
  }

  /**
   * Adds or updates company marine traffic info in the database.
   * If a company marine traffic info with the provided ID exists, it updates the existing info.
   * If not, it adds a new company marine traffic info with the provided ID.
   * @param companyMarineTrafficData The DTO containing company marine traffic information.
   * @returns A promise resolving to an object containing information about the added or updated company marine traffic info.
   */
  async addOrUpdateCompanyMarineTraffic (companyMarineTrafficData: dto.CompanyMarineTrafficDto, userId: number): Promise<entity.CompanyMarineTrafficDetails> {
    // Initialize response object
    let response: entity.CompanyMarineTrafficDetails

    // If company marine traffic info ID is provided, update existing info
    if (companyMarineTrafficData.company_marine_traffic_id) {
      // Retrieve existing company marine traffic info from database
      const dbCompanyMarineTraffic = await findRecordOrThrowError<entity.CompanyMarineTrafficDetails>(
        this.manager,
        entity.CompanyMarineTrafficDetails,
        'id',
        companyMarineTrafficData.company_marine_traffic_id
      )

      // Update company marine traffic info properties with data from DTO
      Object.keys(companyMarineTrafficData).forEach((property) => {
        dbCompanyMarineTraffic[property] = companyMarineTrafficData[property]
      })

      // Save updated company marine traffic info
      response = await this.manager.save(entity.CompanyMarineTrafficDetails, { ...dbCompanyMarineTraffic, updated_by: userId })
    } else {
      // If company marine traffic info ID is not provided, create a new info
      const newCompanyMarineTraffic = this.manager.create(entity.CompanyMarineTrafficDetails, companyMarineTrafficData)

      // Save the new company marine traffic info
      response = await this.manager.save(entity.CompanyMarineTrafficDetails, { ...newCompanyMarineTraffic, created_by: userId })
    }

    await updateModulePercentages(
      this.manager,
      companySubModules.CompanyMarineTrafficInfo,
      companyMarineTrafficData.company_id,
      (Object.keys(companyMarineTrafficData).filter((e) => companyMarineTrafficData[e] !== undefined && companyMarineTrafficData[e] !== null).length - 1) * 25
    )

    await calculateAndUpdateModulePercentage(
      this.manager,
      companyMarineTrafficData,
      companyFieldConstants.companyMarineTrafficInfo,
      companySubModules.CompanyMarineTrafficInfo,
      response.company_id,
      false // isSubModule
    )

    // Return the response object containing information about the added or updated company marine traffic info
    return response
  }

  // NOTE: Company text content management moved to Payload CMS Admin (no duplicate write APIs here).

  /**
   * Get one or all aggregator companies by aggregator ID and company ID from the database with pagination.
   * @param getAggregatorCompaniesData The DTO containing aggregator company data to get.
   * @returns The aggregator company entities.
   */
  async getAggregatorCompanies (getAggregatorCompaniesData: dto.GetAggregatorCompaniesDto): Promise<dto.GetAggregatorCompaniesWithAlreadyImportedDataResponseDto> {
    const { aggregator_company_id: aggregatorCompanyId, aggregator_id: aggregatorId, page, limit, sort_column: sortColumn, sort_type: sortType } = getAggregatorCompaniesData

    if (aggregatorCompanyId) {
      // If there's a company_id provided, check if a record with that company_id exists in the database
      const dbCompany = await this.manager.findOne(entity.AggregatorCompanies, {
        where: { id: aggregatorCompanyId, is_temporary: false },
        relations: ['aggregator']
      })

      // If no record with the provided company_id exists, throw a NotFoundException
      if (!dbCompany) {
        throw new NotFoundException('Aggregator Company not found!')
      }

      // If a record with the provided company_id exists, return it
      return { companies: [dbCompany as dto.AggregatorCompanyWithAlreadyImportedDataDto], total: 1 }
    } else {
      const condition: FindOptionsWhere<entity.AggregatorCompanies> = {
        is_temporary: false
      }

      if (aggregatorId) {
        condition.aggregator_id = aggregatorId
      }

      // If no company_id is provided, calculate the number of records to skip based on pagination
      const skip = (page - 1) * limit

      // Query the database to retrieve companies based on pagination parameters
      const [companies, total] = (await this.manager.findAndCount(entity.AggregatorCompanies, {
        where: condition,
        relations: ['aggregator', 'aggregator_company_mappings'],
        order: {
          status: 'DESC',
          ...getSortingObject(sortColumn ?? 'id', sortType ?? 'ASC')
        },
        take: limit, // Limit the number of records returned per page
        skip // Skip the calculated number of records based on pagination
      })) as [entity.AggregatorCompanies[], number]

      // Process companies to add already_imported_data for not mapped companies
      const processedCompanies = await Promise.all(
        companies.map(async (company) => {
          // Check if this company has no mappings (not imported yet)
          if (!company.aggregator_company_mappings || company.aggregator_company_mappings.length === 0) {
            // Normalize current company name and code for comparison
            const normalizedName = company.name.toLowerCase().replace(/\s+/g, '').trim()
            const normalizedCode = company.code.toLowerCase().replace(/\s+/g, '').trim()

            // Find matching aggregator companies from other aggregators that are already imported
            const matchingAggregatorCompanies = await this.manager
              .createQueryBuilder(entity.AggregatorCompanies, 'ac')
              .innerJoin('ac.aggregator_company_mappings', 'acm')
              .leftJoinAndSelect('ac.aggregator_company_mappings', 'mappings')
              .where('ac.id != :currentId', { currentId: company.id })
              .andWhere('ac.aggregator_id != :currentAggregatorId', { currentAggregatorId: company.aggregator_id })
              .andWhere("(LOWER(REPLACE(ac.name, ' ', '')) = :normalizedName OR LOWER(REPLACE(ac.code, ' ', '')) = :normalizedCode)", { normalizedName, normalizedCode })
              .getMany()

            // If matches found, add already_imported_data
            if (matchingAggregatorCompanies.length > 0) {
              const firstMatch = matchingAggregatorCompanies[0]
              const firstMapping = firstMatch.aggregator_company_mappings?.[0]

              const companyWithAlreadyImportedData: dto.AggregatorCompanyWithAlreadyImportedDataDto = {
                ...company,
                already_imported_data: {
                  aggregatorId: firstMatch.aggregator_id || null,
                  companyName: firstMatch.name,
                  companyCode: firstMatch.code,
                  aggregatorCompanyMappingId: firstMapping?.id
                }
              }
              return companyWithAlreadyImportedData
            }
          }
          // Return company as is if no matches or already has mappings
          return company as dto.AggregatorCompanyWithAlreadyImportedDataDto
        })
      )
      // Return the processed companies
      return { companies: processedCompanies as dto.AggregatorCompanyWithAlreadyImportedDataDto[], total }
    }
  }

  /**
   * Soft deletes an aggregator company and its associated companies.
   * @param dbAggregatorCompany The aggregator company to be deleted.
   * @returns An empty object indicating successful deletion.
   */
  async deleteAggregatorCompany (dbAggregatorCompany: entity.AggregatorCompanies): Promise<{}> {
    // Mark the aggregator company as inactive and not new
    dbAggregatorCompany.status = softDeleteStatus.Inactive
    dbAggregatorCompany.is_new = false

    // Perform the deletion within a transaction
    await this.manager.transaction(async (transManager) => {
      // Delete mappings first
      await transManager.delete(entity.AggregatorCompanyMappings, {
        aggregator_company_id: dbAggregatorCompany.id
      })

      // Save the updated aggregator company
      await transManager.save(entity.AggregatorCompanies, dbAggregatorCompany)

      // Find associated companies linked to the aggregator company
      const companies = await transManager
        .createQueryBuilder(entity.Companies, 'company')
        .innerJoin('company.aggregator_company_mappings', 'acm', 'acm.company_id = company.id')
        .where('acm.aggregator_company_id = :aggregatorCompanyId', {
          aggregatorCompanyId: dbAggregatorCompany.id
        })
        .getMany()

      // If associated companies are found
      if (companies.length > 0) {
        // Extract the IDs of associated companies
        const companyIds = companies.map((company) => company.id)
        // Delete associated companies
        await transManager.delete(entity.Companies, companyIds)
      }
    })

    // Return an empty object indicating successful deletion
    return {}
  }

  /**
   * Retrieves essential info (ID, Name, and Code) of all aggregator companies, optionally filtered by aggregator ID.
   * @param aggregatorId The optional ID of the aggregator to filter the companies.
   * @returns An array of objects containing essential info of the aggregator companies.
   */
  async getAggregatorCompaniesEssentialInfoOnly (aggregatorId?: number): Promise<dto.GetAggregatorCompaniesEssentialInfo[]> {
    const whereCond: FindOptionsWhere<entity.AggregatorCompanies> = {}
    if (aggregatorId) {
      whereCond.aggregator_id = aggregatorId
    }
    const aggregatorCompanies = await this.manager.find(entity.AggregatorCompanies, {
      where: whereCond,
      order: {
        name: 'ASC'
      },
      select: ['id', 'name', 'code']
    })
    return aggregatorCompanies
  }

  /**
   * Retrieves a paginated list of companies along with their associated aggregator entities.
   * Optionally filters the results by company ID.
   * @param paginationData The pagination data including page number, limit, sorting column, and sorting type.
   * @returns An object containing paginated company data and associated aggregator entities.
   */
  async getAggregatorCompanyMappings (paginationData: PaginationDto): Promise<dto.GetAggregatorCompanyMappingResponse> {
    // Define the conditions for finding companies
    const whereCond: FindOptionsWhere<entity.Companies> = {
      status: softDeleteStatus.Active
    }

    // Calculate the number of records to skip based on pagination
    const skip = (paginationData.page - 1) * paginationData.limit

    // Find companies along with their aggregator company mappings
    const [data, total] = await this.findAndCount({
      where: whereCond, // Apply the defined conditions
      relations: ['aggregator_company_mappings', 'aggregator_company_mappings.aggregator_company'], // Include necessary relations
      order: {
        is_new: 'DESC', // Sort by `is_new` first, with `true` (1) before `false` (0)
        ...getSortingObject(paginationData.sort_column ?? 'id', paginationData.sort_type ?? 'ASC') // Sort based on pagination data
      },
      take: paginationData.limit, // Limit the number of records returned per page
      skip // Skip the calculated number of records based on pagination
    })

    // Query builder for fetching associated aggregator entities
    const queryBuilder = this.manager.createQueryBuilder(aggregatorEntity.Aggregators, 'aggregator')

    queryBuilder.innerJoinAndSelect('aggregator.aggregator_companies', 'aggregator_companies')

    // Left join to fetch associated aggregator company mappings
    queryBuilder.leftJoinAndSelect('aggregator_companies.aggregator_company_mappings', 'aggregator_company_mappings')

    // Execute the query and get the result
    const aggregatorCompanies = await queryBuilder.getMany()

    // Return the paginated company data along with associated aggregator entities
    return {
      companies: { data, total },
      aggregatorCompanies
    }
  }

  /**
   * Updates the mappings between aggregator companies and companies based on the provided data.
   * It deletes mappings that need to be removed, updates existing mappings, and creates new mappings as necessary.
   * Additionally, it updates the isNew status for aggregator companies and companies if required.
   * @param updateAggregatorCompanyMappingData The data containing information to update mappings.
   * @returns An empty object upon successful update of the mappings.
   */
  async updateAggregatorCompanyMappings (updateAggregatorCompanyMappingData: dto.UpdateAggregatorCompaniesMapping[], userId: number): Promise<{}> {
    // Start a transaction to ensure data integrity
    await this.manager.transaction(async (transManager) => {
      // Delete mappings that need to be removed
      await transManager.delete(entity.AggregatorCompanyMappings, {
        id: In(updateAggregatorCompanyMappingData.filter((e) => !e.aggregator_company_id && e.id).map((e) => e.id))
      })

      // Separate mappings into those to update and those to create
      const toUpdate = updateAggregatorCompanyMappingData.filter((data) => data.id && data.aggregator_company_id)
      const toCreate = updateAggregatorCompanyMappingData.filter((data) => !data.id && data.aggregator_company_id)

      // Checking if aggregator company has already mapping
      const aggCompanyIdsToCreate: number[] = toCreate.map(({ aggregator_company_id: id }) => id).filter(Boolean) as number[]

      await this.checkIfAggregatorCompanyAlreadyMapped(aggCompanyIdsToCreate, toUpdate)

      // Update existing mappings
      if (toUpdate.length > 0) {
        const updatePromises = toUpdate.map((data) => {
          return transManager
            .createQueryBuilder()
            .update(entity.AggregatorCompanyMappings)
            .set({
              aggregator_company_id: data.aggregator_company_id,
              company_id: data.company_id,
              updated_by: userId
            })
            .where('id = :id', {
              id: data.id
            })
            .execute()
        })

        await Promise.all(updatePromises)
      }

      // Create new mappings
      if (toCreate.length > 0) {
        const newMappings = toCreate.map((data) =>
          transManager.create(entity.AggregatorCompanyMappings, {
            aggregator_company_id: data.aggregator_company_id,
            company_id: data.company_id,
            created_by: userId
          })
        )

        await transManager.save(entity.AggregatorCompanyMappings, newMappings)
      }

      // Update isNew status for aggregator companies if required
      const allAggregatorCompanyIds = updateAggregatorCompanyMappingData.filter((data) => data.aggregator_company_id).map((data) => data.aggregator_company_id)
      if (allAggregatorCompanyIds.length > 0) {
        await transManager.update(entity.AggregatorCompanies, { id: In(allAggregatorCompanyIds) }, { is_new: false, updated_by: userId })
      }

      // Update isNew status for companies if required
      const allCompanyIds = updateAggregatorCompanyMappingData.filter((data) => data.company_id).map((data) => data.company_id)
      if (allCompanyIds.length > 0) {
        await transManager.update(entity.Companies, { id: In(allCompanyIds) }, { updated_by: userId })
      }
    })

    // Return an empty object to indicate successful update
    return {}
  }

  /**
   * Imports aggregators companies using the provided data.
   * If is_select_all is true, it imports all aggregator companies that are not already mapped to any company.
   * If selected_aggregator_company_ids are provided, it imports only the selected aggregator companies.
   * @param importAggregatorCompaniesData The data containing information to import aggregators companies.
   * @returns An empty object upon successful import of the aggregators companies.
   */
  async importAggregatorsCompanies (importAggregatorCompaniesData: dto.ImportAggregatorCompanies, userId: number): Promise<{}> {
    // Destructure the importAggregatorCompaniesData object
    const { is_select_all: isSelectAll, selected_aggregator_company_ids: selectedAggregatorCompanyIds, aggregator_id: aggregatorId } = importAggregatorCompaniesData

    // Initialize an array to store aggregator companies to import
    let aggregatorCompaniesToImport: entity.AggregatorCompanies[] = []

    // Fetch aggregator companies based on the selection criteria
    if (isSelectAll) {
      // If importing all aggregator companies
      const condition: FindOptionsWhere<entity.AggregatorCompanies> = {
        status: softDeleteStatus.Active
      }

      // Add optional conditions if provided
      if (aggregatorId) {
        condition.aggregator_id = aggregatorId
      }

      // Fetch aggregator companies from the database
      const aggregatorCompanies: entity.AggregatorCompanies[] = await this.manager.find(entity.AggregatorCompanies, {
        where: condition,
        relations: ['aggregator_company_mappings']
      })

      // Filter out aggregator companies that are not mapped to any company
      aggregatorCompaniesToImport = aggregatorCompanies.filter((e) => !e.aggregator_company_mappings?.length)
    } else {
      // If importing selected aggregator companies
      const aggregatorCompanies: entity.AggregatorCompanies[] = await this.manager.find(entity.AggregatorCompanies, {
        where: {
          id: In(selectedAggregatorCompanyIds),
          status: softDeleteStatus.Active
        }
      })
      aggregatorCompaniesToImport = aggregatorCompanies
    }

    // Checking if aggregator company has already mapping
    const aggregatorCompanyIds = aggregatorCompaniesToImport.map(({ id }) => id)
    await this.checkIfAggregatorCompanyAlreadyMapped(aggregatorCompanyIds)

    // Start a transaction to ensure data integrity
    await this.manager.transaction(async (transManager) => {
      // Create companies and their mappings within the transaction
      const companies = aggregatorCompaniesToImport.map((aggComp) => {
        const company = new entity.Companies()
        company.name = aggComp.name
        company.code = aggComp.code
        company.is_new = true
        company.created_by = userId
        company.selling_from_aggregator_id = aggregatorId
        return company
      })
      const dbCompanies = await transManager.save(entity.Companies, companies)

      const aggregatorCompaniesMappings = dbCompanies.map((comp, idx) => {
        const aggCompMap = new entity.AggregatorCompanyMappings()
        aggCompMap.aggregator_company_id = aggregatorCompaniesToImport[idx].id
        aggCompMap.company_id = comp.id
        return aggCompMap
      })
      await transManager.save(entity.AggregatorCompanyMappings, aggregatorCompaniesMappings)

      // Mark aggregator companies as not new if they were imported
      const allAggregatorCompanyIds = aggregatorCompaniesToImport.filter((data) => data.id).map((data) => data.id)
      if (allAggregatorCompanyIds.length > 0) {
        await transManager.update(entity.AggregatorCompanies, { id: In(allAggregatorCompanyIds) }, { is_new: false, updated_by: userId })
      }
    })

    // Return an empty object to indicate successful import
    return {}
  }

  /**
   * Adds a new company incentive in the database.
   * @param addCompanyIncentiveDto The DTO containing information to add a company incentive.
   * @returns The newly added company incentive entity.
   */
  async addCompanyIncentive (addCompanyIncentiveDto: dto.CompanyIncentiveDto, userId: number): Promise<entity.CompanyIncentives> {
    const dbCompanyIncentive = this.manager.create(entity.CompanyIncentives, addCompanyIncentiveDto)
    const response = await this.manager.save(entity.CompanyIncentives, { ...dbCompanyIncentive, created_by: userId })

    await calculateAndUpdateModulePercentage(
      this.manager,
      addCompanyIncentiveDto,
      companyFieldConstants.companyIncentive,
      companySubModules.CompanyIncentives,
      response.company_id,
      false // isSubModule
    )
    return response
  }

  // eslint-disable-next-line
  async findAllWithPagination<Entity extends ObjectLiteral>(
    entity: { new (): Entity }, // Constructor type for entity class
    where: FindOptionsWhere<Entity> = {}, // Optional where condition
    skip: number = 0, // Default skip value
    take: number = 10, // Default take value
    order = {}, // Optional order condition
    relations: string[] = []
  ): Promise<[Entity[], number]> {
    return this.manager.findAndCount(entity, {
      where,
      order,
      take,
      skip,
      relations
    })
  }

  /**
   * Partially updates an existing company's information.
   * @param id The ID of the company to update.
   * @param updateCompanyTicketFlagDto The DTO containing the company ticket flag information to update.
   * @returns The updated company entity.
   */
  async updateCompanyTicketFlag (id: number, updateCompanyTicketFlagDto: dto.UpdateCompanyTicketFlagDto, userId: number): Promise<entity.CompanyTicketFlags> {
    const dbCompany = await findRecordOrThrowError(this.manager, entity.CompanyTicketFlags, 'id', id)
    Object.keys(updateCompanyTicketFlagDto).forEach((property) => {
      dbCompany[property] = updateCompanyTicketFlagDto[property]
    })
    return this.manager.save({ ...dbCompany, updated_by: userId })
  }

  /**
   * Checks if any aggregator company is already mapped to the given IDs.
   * @param ids The array of aggregator company IDs to check.
   * @returns A promise that resolves to void.
   * @throws ConflictException if any aggregator company is already mapped.
   */
  async checkIfAggregatorCompanyAlreadyMapped (aggCompanyIdsToCreate: number[] = [], aggCompaniesToUpdate: dto.UpdateAggregatorCompaniesMapping[] = []): Promise<void> {
    if (!aggCompanyIdsToCreate.length && !aggCompaniesToUpdate.length) return

    const record = await this.manager.findOne(entity.AggregatorCompanyMappings, {
      where: {
        aggregator_company_id: In([...aggCompanyIdsToCreate, ...aggCompaniesToUpdate.map((e) => e.aggregator_company_id)]),
        id: Not(In(aggCompaniesToUpdate.map((e) => e.id)))
      },
      relations: ['aggregator_company', 'company']
    })

    if (record) {
      throw new ConflictException(`The aggregator company "${record?.aggregator_company?.name}" is already mapped to our company "${record.company?.name}"`)
    }
  }

  async reCalculateCompanyModulePercentage (companyId: number): Promise<any> {
    const percentageInfo = {
      company_data: '0',
      company_contacts: '0',
      company_stamps: '0',
      company_marine_traffic_info: '0',
      // company_web_checkin_info: '0',
      company_commission: '0'
      // company_cancellation_amendment_flags: '0'
    }

    const moduleNames = Object.values(companySubModules)
    const modulePercentages = await this.manager.find(ModulePercentages, {
      relations: ['module'],
      where: {
        module: { name: In(moduleNames) },
        entity_id: companyId
      }
    })

    const subModuleTableMap: Record<string, { table: any; key: string }> = {}

    // we don't need to check for company-data as it is percentage calculation is based on fields, and not on the number of records
    // subModuleTableMap['company-data'] = { table: entity.Companies, key: 'id' }
    subModuleTableMap['company-contacts'] = { table: entity.CompanyContacts, key: 'company_id' }
    subModuleTableMap['company-stamp-data'] = { table: entity.CompanyStamps, key: 'company_id' }
    subModuleTableMap['company-commission'] = { table: entity.CompanyCommissions, key: 'company_id' }
    subModuleTableMap['company-incentives'] = { table: entity.CompanyIncentives, key: 'company_id' }

    for (const subModuleKey of Object.keys(companySubModules)) {
      const moduleName = companySubModules[subModuleKey]

      const moduleRecord = modulePercentages.find((mp) => mp.module?.name === moduleName)
      let percentage = moduleRecord?.percentage_filled ?? 0

      const config = subModuleTableMap[moduleName]

      if (config) {
        const exists = await checkSubModuleDataExistence(this.manager, config.table, { [config.key]: companyId })
        percentage = exists ? 100 : 0
      }
      await updateModulePercentages(this.manager, moduleName, companyId, percentage)

      percentageInfo[subModuleKey] = percentage.toString()
    }
    // const percentage = Object.values(percentageInfo).reduce((acc, val) => acc + parseFloat(val), 0) / Object.keys(percentageInfo).length

    return {}
  }

  /**
   * Finds a marine traffic by specified company id.
   * @param companyId The conditions to search for.
   * @returns The marine traffic entity if found, otherwise null.
   */
  async findMarineTrafficByCompany (companyId: number): Promise<entity.CompanyMarineTrafficDetails | null> {
    const recordsToUpdate = await this.manager.findOne(entity.CompanyMarineTrafficDetails, {
      where: { company_id: companyId }
    })
    return recordsToUpdate
  }

  /**
   * Updates basic ticket configuration settings for a company.
   * @param companyId The ID of the company to update.
   * @param updateBasicTicketConfiguration The configuration data to update.
   * @param userId The ID of the user performing the update.
   * @returns The updated company settings (partial), or null if not found.
   */
  async updateBasicTicketConfiguration (
    companyId: number,
    updateBasicTicketConfiguration: dto.UpdateBasicTicketConfiguration,
    userId: number
  ): Promise<Partial<entity.Companies> | null> {
    return await this.manager.transaction(async (transManager) => {
      const existingCompany = await transManager.findOne(entity.Companies, {
        where: { id: companyId }
      })

      if (!existingCompany) {
        return null
      }

      const updatedCompany = {
        ...updateBasicTicketConfiguration,
        updated_by: userId
      }

      await transManager.update(entity.Companies, { id: companyId }, updatedCompany)

      return {
        id: companyId,
        ...updateBasicTicketConfiguration
      }
    })
  }

  /**
   * List incentives for a specific company with pagination, sorting, and filters
   */
  async getCompanyIncentives (companyId: number, query: IncentiveListQueryDto): Promise<IncentiveListResponseDto> {
    const { page = 1, limit = 10, sort_type: sortType = 'DESC', sort_column: sortColumn = 'id', year, aggregator_id: aggregatorId } = query
    const skip = (page - 1) * limit
    const order: any = getSortingObject(sortColumn ?? 'id', sortType ?? 'DESC')
    const where: FindOptionsWhere<CompanyIncentives> = { company_id: companyId }
    if (year) where.year = year
    if (aggregatorId) where.aggregator_id = aggregatorId

    const [data, total] = await this.manager.findAndCount(CompanyIncentives, {
      where,
      order,
      take: limit,
      skip
    })
    return {
      data: data as CompanyIncentiveDto[],
      total,
      page,
      limit
    }
  }

  /**
   * Update an existing incentive record for a company
   */
  async updateCompanyIncentive (incentiveId: number, updateDto: dto.UpdateCompanyIncentiveDto): Promise<dto.CompanyIncentiveDto> {
    const incentive = await findRecordOrThrowError(this.manager, entity.CompanyIncentives, 'id', incentiveId)
    // Only update fields that are provided in the DTO (partial update)
    const fieldsToUpdate: Partial<dto.CompanyIncentiveDto> = {}
    Object.keys(updateDto).forEach((key) => {
      if (updateDto[key] !== undefined) {
        fieldsToUpdate[key] = updateDto[key]
      }
    })
    // Update fields from DTO
    Object.assign(incentive, fieldsToUpdate)
    const updated = await this.manager.save(entity.CompanyIncentives, incentive)
    return updated as dto.CompanyIncentiveDto
  }

  /**
   * Update only the liknoss_umbrella flag for a specific company
   */
  async updateLiknossUmbrellaFlag (companyId: number, liknossUmbrella: boolean): Promise<void> {
    await this.manager.update(entity.Companies, { id: companyId }, { liknoss_umbrella: liknossUmbrella })
  }

  /**
   * Sync aggregator companies via cron
   * @param aggregatorId The ID of the aggregator to sync companies for
   * @param liknosApiCompanies The companies data from liknos api
   * @param userId The ID of the user performing the sync
   * @returns An empty object upon successful sync
   */
  async cronSyncAggregatorCompanies (aggregatorId: number, liknosApiCompanies: LiknosApiCompanies[], userId: number): Promise<{}> {
    // Helper function to normalize strings for comparison (remove spaces and convert to lowercase e.g Sea jets to seajets)
    const normalizeString = (str: string) => str.toLowerCase().replace(/\s+/g, '').trim()

    await this.manager.transaction(async (transactionManager) => {
      // 1. Delete all existing temporary records for this aggregator
      await transactionManager.delete(entity.AggregatorCompanies, {
        aggregator_id: aggregatorId,
        is_temporary: true
      })

      // 2. Get existing aggregator companies for this aggregator
      const dbAggregatorCompanies = await transactionManager.find(entity.AggregatorCompanies, {
        where: {
          aggregator_id: aggregatorId,
          is_temporary: false
        }
      })

      // 4. Process each company from API
      const companiesToCreate: Partial<entity.AggregatorCompanies>[] = []

      for (const apiCompany of liknosApiCompanies) {
        let dbAggregatorCompany: any = dbAggregatorCompanies.find(
          (company) => normalizeString(company.code) === normalizeString(apiCompany.abbreviation) && normalizeString(company.name) === normalizeString(apiCompany.description)
        )
        if (!dbAggregatorCompany) {
          dbAggregatorCompany = dbAggregatorCompanies.find(
            (company) => normalizeString(company.code) === normalizeString(apiCompany.abbreviation) || normalizeString(company.name) === normalizeString(apiCompany.description)
          )
          if (dbAggregatorCompany) {
            if (
              liknosApiCompanies.some(
                (company) =>
                  normalizeString(company.abbreviation) === normalizeString(dbAggregatorCompany.code) &&
                  normalizeString(company.description) === normalizeString(dbAggregatorCompany.name)
              )
            ) {
              dbAggregatorCompany = null
            }
          }
        }

        if (dbAggregatorCompany) {
          // Check if data is identical, so no need to create temporary record
          const isIdentical =
            normalizeString(dbAggregatorCompany.code) === normalizeString(apiCompany.abbreviation) &&
            normalizeString(dbAggregatorCompany.name) === normalizeString(apiCompany.description) &&
            dbAggregatorCompany.status === 1
          if (!isIdentical) {
            // Company exists - create temporary record with new data
            companiesToCreate.push({
              aggregator_id: aggregatorId,
              code: apiCompany.abbreviation,
              name: apiCompany.description,
              is_temporary: true,
              is_new: false,
              status: 1,
              created_by: userId,
              updated_by: userId
            })
          }
          // If identical, skip - no action needed
        } else {
          // NEW company - create permanent record (only when BOTH code AND name don't match)
          companiesToCreate.push({
            aggregator_id: aggregatorId,
            code: apiCompany.abbreviation,
            name: apiCompany.description,
            is_temporary: false,
            is_new: true,
            status: 1,
            created_by: userId,
            updated_by: userId
          })
        }
      }

      // 5. Update is_deleted_from_aggregator flag for matched companies
      const deletedAggregatorCompanyIds: number[] = dbAggregatorCompanies
        .filter(
          (dbCompany) =>
            dbCompany.status === softDeleteStatus.Active &&
            !liknosApiCompanies.some(
              (apiCompany) =>
                normalizeString(dbCompany.code) === normalizeString(apiCompany.abbreviation) || normalizeString(dbCompany.name) === normalizeString(apiCompany.description)
            )
        )
        .map((e) => e.id)
      if (deletedAggregatorCompanyIds.length) {
        await transactionManager.update(entity.AggregatorCompanies, { id: In(deletedAggregatorCompanyIds), aggregator_id: aggregatorId }, { is_deleted_from_aggregator: true })
      }

      // 6. Insert all companies in batch (outside loop)
      if (companiesToCreate.length) {
        await transactionManager.save(entity.AggregatorCompanies, companiesToCreate)
      }
    })

    return {}
  }

  /**
   * Get aggregator differences list
   * @param aggregatorId The ID of the aggregator to get differences for
   * @returns The differences list response
   */
  async getAggregatorDifferencesList (aggregatorId: number): Promise<dto.AggregatorDifferencesListResponseDto> {
    // Get all permanent records for this aggregator
    const dbAggregatorCompanies = await this.manager.find(entity.AggregatorCompanies, {
      where: {
        aggregator_id: aggregatorId
      }
    })

    const dbPermanentAggregatorCompanies = dbAggregatorCompanies.filter((ac) => !ac.is_temporary)
    const dbTemporaryAggregatorCompanies = dbAggregatorCompanies.filter((ac) => ac.is_temporary)

    const unkillAggregatorCompanies: dto.UnkillAggregatorCompanyItemDto[] = []
    let deletedAggregatorCompanies: dto.DeletedAggregatorCompanyItemDto[] = []
    const differencesAggregatorCompanies: dto.DifferencesAggregatorCompanyItemDto[] = []

    // Process unkill companies (temporary records that match deleted permanent records)
    for (const tempRecord of dbTemporaryAggregatorCompanies) {
      const permanentRecord = dbPermanentAggregatorCompanies.find((pr) => pr.code === tempRecord.code && pr.name === tempRecord.name && pr.status === 0)

      if (permanentRecord) {
        unkillAggregatorCompanies.push({
          id: permanentRecord.id,
          temporary_id: tempRecord.id,
          code: tempRecord.code,
          name: tempRecord.name
        })
      }
    }

    // Filter deleted companies
    deletedAggregatorCompanies = dbAggregatorCompanies.filter((e) => e.is_deleted_from_aggregator)

    // Process differences companies (permanent records with different name/code in API)
    for (const tempRecord of dbTemporaryAggregatorCompanies) {
      const permanentRecords = dbPermanentAggregatorCompanies.filter(
        (pr) => (pr.code === tempRecord.code && pr.name !== tempRecord.name) || (pr.name === tempRecord.name && pr.code !== tempRecord.code)
      )

      if (permanentRecords.length) {
        differencesAggregatorCompanies.push(
          ...permanentRecords.map((e) => ({
            id: e.id,
            temporary_id: tempRecord.id,
            current_code: e.code,
            new_code: tempRecord.code,
            current_name: e.name,
            new_name: tempRecord.name
          }))
        )
      }
    }

    return {
      unkill_aggregator_companies: unkillAggregatorCompanies,
      deleted_aggregator_companies: deletedAggregatorCompanies,
      differences_aggregator_companies: differencesAggregatorCompanies
    }
  }

  /**
   * Unkill aggregator companies
   * @param aggregatorCompanyIds Array of aggregator company IDs to unkill
   * @param userId The ID of the user performing the action
   * @returns An empty object upon successful unkill
   */
  async unkillAggregatorCompanies (unkillData: dto.UnkillAggregatorCompaniesDto, userId: number): Promise<{}> {
    await this.manager.transaction(async (transactionManager) => {
      // Update permanent records to active status
      await transactionManager.update(
        entity.AggregatorCompanies,
        { id: In(unkillData.aggregator_company_ids) },
        {
          status: 1,
          is_temporary: false,
          updated_by: userId
        }
      )

      await transactionManager.delete(entity.AggregatorCompanies, {
        id: In(unkillData.temp_aggregator_company_ids)
      })
    })

    return {}
  }

  /**
   * Delete aggregator companies
   * @param aggregatorCompanyIds Array of aggregator company IDs to delete
   * @param userId The ID of the user performing the action
   * @returns An empty object upon successful deletion
   */
  async deleteAggregatorCompanies (aggregatorCompanyIds: number[], userId: number): Promise<{}> {
    // Start a transaction to ensure data integrity
    await this.manager.transaction(async (transManager) => {
      // Get the companies that will be affected by this deletion
      const affectedCompanies = await transManager
        .createQueryBuilder(entity.Companies, 'company')
        .innerJoin('company.aggregator_company_mappings', 'acm', 'acm.company_id = company.id')
        .where('acm.aggregator_company_id IN (:...aggregatorCompanyIds)', {
          aggregatorCompanyIds
        })
        .getMany()

      // Remove mappings first
      await transManager.delete(entity.AggregatorCompanyMappings, {
        aggregator_company_id: In(aggregatorCompanyIds)
      })

      // Mark aggregator companies as deleted
      await transManager.update(
        entity.AggregatorCompanies,
        { id: In(aggregatorCompanyIds) },
        {
          status: 0,
          is_deleted_from_aggregator: false,
          updated_by: userId
        }
      )

      // Check which companies now have no mappings and disable them
      const companiesToDisable: number[] = []

      for (const company of affectedCompanies) {
        // Check if this company still has any mappings
        const remainingMappings = await transManager
          .createQueryBuilder(entity.AggregatorCompanyMappings, 'acm')
          .where('acm.company_id = :companyId', { companyId: company.id })
          .getCount()

        // If no mappings remain, disable the company
        if (remainingMappings === 0) {
          companiesToDisable.push(company.id)
        }
      }

      // Disable companies that have no mappings
      if (companiesToDisable.length > 0) {
        await transManager.update(
          entity.Companies,
          { id: In(companiesToDisable) },
          {
            status: 0,
            selling_from_aggregator_id: null,
            updated_by: userId
          }
        )
      }
    })

    return {}
  }

  /**
   * Update aggregator companies differences
   * @param dataToUpdate Array of aggregator company IDs to update
   * @param userId The ID of the user performing the action
   * @returns An empty object upon successful update
   */
  async updateAggregatorCompaniesDifferences (dataToUpdate: dto.UpdateAggregatorCompaniesDifferencesDto[], userId: number): Promise<{}> {
    await this.manager.transaction(async (transactionManager) => {
      // Get permanent records for these IDs
      const tempRecords = await transactionManager.find(entity.AggregatorCompanies, {
        where: {
          id: In(dataToUpdate.map((e) => e.temp_aggregator_company_id))
        }
      })

      const permanentRecordsToUpdate: any[] = []
      tempRecords.forEach((e) => {
        const id = dataToUpdate.find((j) => j.temp_aggregator_company_id === e.id)?.aggregator_company_id
        permanentRecordsToUpdate.push({
          id,
          name: e.name,
          code: e.code,
          updated_by: userId
        })
      })

      // Perform all updates in batch (outside loop)
      if (permanentRecordsToUpdate.length) {
        await transactionManager.save(entity.AggregatorCompanies, permanentRecordsToUpdate)
      }

      // Delete temporary records that were used for updates
      await transactionManager.delete(entity.AggregatorCompanies, {
        id: In(dataToUpdate.map((e) => e.temp_aggregator_company_id))
      })
    })

    return {}
  }

  /**
   * Update aggregator company name and code
   * @param aggregatorCompanyId The ID of the aggregator company to update
   * @param updateData The DTO containing new name and code
   * @param userId The ID of the user performing the action
   * @returns The updated aggregator company entity
   */
  async updateAggregatorCompany (aggregatorCompanyId: number, updateData: dto.UpdateAggregatorCompanyDto, userId: number): Promise<entity.AggregatorCompanies> {
    // Find the aggregator company to update
    const aggregatorCompany = await findRecordOrThrowError(this.manager, entity.AggregatorCompanies, 'id', aggregatorCompanyId)

    // Check if another aggregator company with the same code exists (excluding current one)
    const existingCompanyWithCode = await this.manager.findOne(entity.AggregatorCompanies, {
      where: {
        code: updateData.code,
        id: Not(aggregatorCompanyId)
      }
    })

    if (existingCompanyWithCode) {
      throw new ConflictException('An aggregator company with this code already exists.')
    }

    // Update the aggregator company
    aggregatorCompany.code = updateData.code
    aggregatorCompany.name = updateData.name
    aggregatorCompany.updated_by = userId

    return await this.manager.save(entity.AggregatorCompanies, aggregatorCompany)
  }

  /**
   * Update aggregator company selling status
   * @param companiesData Array of objects containing aggregator company ID and selling status
   * @param userId The ID of the user performing the action
   * @returns An empty object upon successful update
   */
  async updateAggregatorCompanySellingStatus (companiesData: dto.AggregatorCompanySellingStatusItemDto[], userId: number): Promise<{}> {
    if (companiesData.length === 0) {
      return {}
    }

    // Extract all IDs for validation
    const companyIds = companiesData.map((company) => company.id)

    // Verify all companies exist
    const existingCompanies = await this.manager.find(entity.AggregatorCompanies, {
      where: { id: In(companyIds) }
    })

    if (existingCompanies.length !== companyIds.length) {
      throw new NotFoundException('One or more aggregator companies not found.')
    }

    // Start a transaction to ensure data integrity
    await this.manager.transaction(async (transManager) => {
      // Update aggregator companies selling status
      const updatesToPerform: Partial<entity.AggregatorCompanies>[] = companiesData.map((company) => ({
        id: company.id,
        is_selling: company.is_selling,
        updated_by: userId
      }))

      await transManager.save(entity.AggregatorCompanies, updatesToPerform)

      // Get all aggregator company IDs that need updates
      const aggregatorCompanyIds = companiesData.map((company) => company.id)

      // Fetch all mapped companies in one query outside the loop
      const allMappedCompanies = await transManager
        .createQueryBuilder(entity.Companies, 'company')
        .innerJoin('company.aggregator_company_mappings', 'acm', 'acm.company_id = company.id')
        .where('acm.aggregator_company_id IN (:...aggregatorCompanyIds)', {
          aggregatorCompanyIds
        })
        .leftJoinAndSelect('company.aggregator_company_mappings', 'mappings')
        .getMany()

      // Group companies by aggregator company ID
      const companiesByAggregatorId = new Map<number, entity.Companies[]>()
      for (const company of allMappedCompanies) {
        const aggregatorCompanyMapping = company.aggregator_company_mappings?.find(
          (mapping) => mapping.aggregator_company_id && aggregatorCompanyIds.includes(mapping.aggregator_company_id)
        )
        if (aggregatorCompanyMapping && aggregatorCompanyMapping.aggregator_company_id) {
          const aggregatorCompanyId = aggregatorCompanyMapping.aggregator_company_id
          if (!companiesByAggregatorId.has(aggregatorCompanyId)) {
            companiesByAggregatorId.set(aggregatorCompanyId, [])
          }
          companiesByAggregatorId.get(aggregatorCompanyId)!.push(company)
        }
      }

      // Prepare all company updates
      const companyUpdates: Array<{ companyIds: number[]; sellingFromAggregatorId: number | null }> = []

      for (const companyData of companiesData) {
        const aggregatorCompany = existingCompanies.find((ac) => ac.id === companyData.id)
        if (aggregatorCompany) {
          const mappedCompanies = companiesByAggregatorId.get(companyData.id) || []

          if (mappedCompanies.length > 0) {
            const companyIds = mappedCompanies.map((company) => company.id)
            let sellingFromAggregatorId: number | null = null

            if (companyData.is_selling) {
              // Enable selling: set to current aggregator
              sellingFromAggregatorId = aggregatorCompany.aggregator_id || null

              // Auto-disable other aggregator companies for the same company
              const otherAggregatorCompanies = await transManager.find(entity.AggregatorCompanies, {
                where: {
                  id: Not(companyData.id), // Exclude current aggregator company
                  aggregator_company_mappings: {
                    company_id: In(companyIds)
                  }
                },
                relations: ['aggregator_company_mappings']
              })

              // Disable other aggregator companies
              if (otherAggregatorCompanies.length > 0) {
                const otherAggregatorCompanyIds = otherAggregatorCompanies.map((ac) => ac.id)
                await transManager.update(entity.AggregatorCompanies, { id: In(otherAggregatorCompanyIds) }, { is_selling: false, updated_by: userId })
              }
            } else {
              // Disable selling: clear the field
              sellingFromAggregatorId = null

              // Check if this company has any other active selling aggregator companies
              const otherActiveAggregatorCompanies = await transManager.find(entity.AggregatorCompanies, {
                where: {
                  id: Not(companyData.id),
                  is_selling: true,
                  aggregator_company_mappings: {
                    company_id: In(companyIds)
                  }
                },
                relations: ['aggregator_company_mappings']
              })

              // If no other active selling aggregator companies, disable the company
              if (otherActiveAggregatorCompanies.length === 0) {
                await transManager.update(
                  entity.Companies,
                  { id: In(companyIds) },
                  {
                    status: 0,
                    selling_from_aggregator_id: null,
                    updated_by: userId
                  }
                )
              }
            }

            companyUpdates.push({
              companyIds,
              sellingFromAggregatorId
            })
          }
        }
      }

      // Perform all company updates in batch
      if (companyUpdates.length > 0) {
        const updatePromises = companyUpdates.map((update) =>
          transManager.update(
            entity.Companies,
            { id: In(update.companyIds) },
            {
              selling_from_aggregator_id: update.sellingFromAggregatorId,
              updated_by: userId
            }
          )
        )

        await Promise.all(updatePromises)
      }
    })

    return {}
  }
}
