import { Injectable } from '@nestjs/common'
import * as aggregatorEntity from '@entities/administration/aggregators'
import { aggregatorStatus } from '../../aggregators/enums/aggregators.enums'
import { PaginationDto, PaginationResponseDto } from '../../utils/dtos/pagination.dto'
import { findRecordOrThrowError } from '../../utils/functions/database.helper'
import { CompanyStamps } from '@entities/administration/company-stamps/company-stamps.entity'
import * as companyEntity from '@entities/administration/companies'
import { companyStatus } from '../enums/companies.enums'
import { CompanyStampsRepository } from './company-stamps.repository'
import { CompanyStampPartialDto } from './dto/company-stamp-partial.dto'
import { CompanyStampDto } from './dto/company-stamp.dto'

@Injectable()
export class CompanyStampsService {
  // eslint-disable-next-line
  constructor(private readonly companyStampsRepository: CompanyStampsRepository) {}

  /**
   * Creates a new company stamp in the database.
   * @param createCompanyStampDto The DTO containing company stamp information to create.
   * @returns The newly created company stamp entity.
   */
  async createCompanyStamp (createCompanyStampDto: CompanyStampDto, userId: number): Promise<CompanyStamps> {
    return await this.companyStampsRepository.createCompanyStamp(createCompanyStampDto, userId)
  }

  /**
   * Updates an existing company stamp in the database.
   * @param id The ID of the company stamp to update.
   * @param updateCompanyStamp The DTO containing updated company stamp information.
   * @returns The updated company stamp entity.
   */
  async updateCompanyStamp (id: number, updateCompanyStamp: CompanyStampDto, userId: number): Promise<CompanyStamps> {
    return await this.companyStampsRepository.updateCompanyStamp(id, updateCompanyStamp, userId)
  }

  /**
   * Updates an existing company stamp partially in the database.
   * @param id The ID of the company stamp to update partially.
   * @param updateCompanyStamp The DTO containing partially updated company stamp information.
   * @returns The updated company stamp entity.
   */
  async updateCompanyStampPartially (id: number, updateCompanyStamp: CompanyStampPartialDto, userId: number): Promise<CompanyStamps> {
    return await this.companyStampsRepository.updateCompanyStampPartially(id, updateCompanyStamp, userId)
  }

  /**
   * Retrieves a paginated list of all company stamps from the database.
   * @param paginationInfo The DTO containing pagination information.
   * @returns A paginated list of company stamps.
   */
  async getAllCompanyStampsWithPagination (paginationInfo: PaginationDto, companyId: number, aggregatorId?: number): Promise<PaginationResponseDto> {
    await findRecordOrThrowError<companyEntity.Companies>(this.companyStampsRepository.manager, companyEntity.Companies, 'id', companyId, {
      status: companyStatus.Active
    })
    if (aggregatorId) {
      await findRecordOrThrowError<aggregatorEntity.Aggregators>(this.companyStampsRepository.manager, aggregatorEntity.Aggregators, 'id', aggregatorId, {
        status: aggregatorStatus.Active
      })
    }
    return await this.companyStampsRepository.getAllCompanyStampsWithPagination(paginationInfo, companyId, aggregatorId)
  }
}
