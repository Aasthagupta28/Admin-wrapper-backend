import { CompanyStamps } from '@entities/administration/company-stamps/company-stamps.entity'
import { Injectable } from '@nestjs/common'
import { InjectDataSource } from '@nestjs/typeorm'
import { DataSource, FindOptionsWhere, Repository } from 'typeorm'
import { PaginationDto, PaginationResponseDto } from '../../utils/dtos/pagination.dto'
import { companySubModules } from '../../utils/enums/modules.enum'
import { calculateAndUpdateModulePercentage, findRecordOrThrowError, getSortingObject } from '../../utils/functions/database.helper'
import * as companyFieldConstants from '../constants/company-module-field.constants'
import { CompanyStampPartialDto } from './dto/company-stamp-partial.dto'
import { CompanyStampDto } from './dto/company-stamp.dto'

@Injectable()
export class CompanyStampsRepository extends Repository<CompanyStamps> {
  constructor (
    @InjectDataSource('administration_database')
    readonly dataSource: DataSource
  ) {
    super(CompanyStamps, dataSource.createEntityManager())
  }

  /**
   * Creates a new company stamp in the database.
   * @param createCompanyStampDto The DTO containing company stamp information.
   * @returns The newly created company stamp
   */
  async createCompanyStamp (createCompanyStampDto: CompanyStampDto, userId: number): Promise<CompanyStamps> {
    const dbCompanyStamp = this.manager.create(CompanyStamps, createCompanyStampDto)
    const response = await this.manager.save(CompanyStamps, { ...dbCompanyStamp, created_by: userId })

    await calculateAndUpdateModulePercentage(
      this.manager,
      createCompanyStampDto,
      companyFieldConstants.companyStamp,
      companySubModules.CompanyStamp,
      response.company_id,
      true // isSubModule
    )
    return response
  }

  /**
   * Updates an existing company stamp in the database.
   * @param id The ID of the company stamp to update.
   * @param updateCompanyStamp The DTO containing updated company stamp information.
   * @returns The updated company stamp
   */
  async updateCompanyStamp (id: number, updateCompanyStamp: CompanyStampDto, userId: number): Promise<CompanyStamps> {
    const dbCompanyStamp = await findRecordOrThrowError<CompanyStamps>(this.manager, CompanyStamps, 'id', id)

    Object.keys(updateCompanyStamp).forEach((property) => {
      // eslint-disable-next-line
      dbCompanyStamp[property] = updateCompanyStamp[property]
    })

    await calculateAndUpdateModulePercentage(
      this.manager,
      updateCompanyStamp,
      companyFieldConstants.companyStamp,
      companySubModules.CompanyStamp,
      id,
      true // isSubModule
    )

    return await this.manager.save(CompanyStamps, { ...dbCompanyStamp, updated_by: userId })
  }

  /**
   * Partially updates an existing company stamp's information.
   * @param id The ID of the company stamp to update.
   * @param companyStampToUpdate The DTO containing the partial company stamp information to update.
   * @returns The updated company stamp
   */
  async updateCompanyStampPartially (id: number, companyStampToUpdate: CompanyStampPartialDto, userId: number): Promise<CompanyStamps> {
    const dbCompanyStamp = await findRecordOrThrowError<CompanyStamps>(this.manager, CompanyStamps, 'id', id)

    Object.keys(companyStampToUpdate).forEach((property) => {
      // eslint-disable-next-line
      dbCompanyStamp[property] = companyStampToUpdate[property]
    })
    return await this.manager.save(CompanyStamps, { ...dbCompanyStamp, updated_by: userId })
  }

  /**
   * Retrieves a paginated list of all company stamps from the database.
   * @param paginationInfo The DTO containing pagination information.
   * @returns A paginated list of company stamps.
   */
  async getAllCompanyStampsWithPagination (paginationInfo: PaginationDto, companyId: number, aggregatorId?: number): Promise<PaginationResponseDto> {
    const { sort_column: sortColumn, sort_type: sortType, limit = 10, page = 1 } = paginationInfo
    const skip = (page - 1) * limit

    // Build where conditions
    const where: FindOptionsWhere<CompanyStamps> = {
      company_id: companyId
    }

    if (aggregatorId) {
      where.aggregator_id = aggregatorId
    }

    // Use getSortingObject utility function for consistent sorting
    const order = { ...getSortingObject(sortColumn ?? 'id', sortType ?? 'ASC') }

    const [data, total] = await this.manager.findAndCount(CompanyStamps, {
      where,
      order,
      relations: ['company'],
      take: limit,
      skip
    })

    return { data, total }
  }
}
