import { Injectable } from '@nestjs/common'
import { KEYWORD } from '../../utils/constants'
import { DataSource, Not, Repository } from 'typeorm'
import { PaginationDto } from '../../utils/dtos/pagination.dto'
import { checkIfRecordDoesNotExist, findRecordOrThrowError } from '../../utils/functions/database.helper'
import { CompanyPhotoCategories } from '@entities/administration/company-photo-categories/company-photo-categories.entity'
import { companyPhotoCategoryStatus } from '../enums/companies.enums'
import { CompanyPhotoCategoryDto } from './dto/company-photo-category.dto'
import { InjectDataSource } from '@nestjs/typeorm'

@Injectable()
export class CompanyPhotoCategoriesRepository extends Repository<CompanyPhotoCategories> {
  constructor (
    @InjectDataSource('administration_database')
    readonly dataSource: DataSource
  ) {
    super(CompanyPhotoCategories, dataSource.createEntityManager())
  }

  /**
   * Creates a new company photo category in the database.
   * @param createCompanyPhotoCategoryDto The DTO containing company photo category information.
   * @returns The newly created company photo category entity.
   */
  async createCompanyPhotoCategory (createCompanyPhotoCategoryDto: CompanyPhotoCategoryDto, userId: number): Promise<CompanyPhotoCategories> {
    await checkIfRecordDoesNotExist(this.manager, CompanyPhotoCategories, { name: createCompanyPhotoCategoryDto.name }, KEYWORD.COMPANY_PHOTO_CATEGORY)

    const dbCompanyPhotoCategory = this.manager.create(CompanyPhotoCategories, createCompanyPhotoCategoryDto)
    return await this.manager.save(CompanyPhotoCategories, { ...dbCompanyPhotoCategory, created_by: userId })
  }

  /**
   * Updates an existing company photo category in the database.
   * @param id The ID of the company photo category to update.
   * @param updateCompanyPhotoCategory The DTO containing updated company photo category information.
   * @returns The updated company photo category entity.
   */
  async updateCompanyPhotoCategory (id: number, updateCompanyPhotoCategory: CompanyPhotoCategoryDto, userId: number): Promise<CompanyPhotoCategories> {
    const dbCompanyPhotoCategory = await findRecordOrThrowError<CompanyPhotoCategories>(this.manager, CompanyPhotoCategories, 'id', id)

    await checkIfRecordDoesNotExist(this.manager, CompanyPhotoCategories, { name: updateCompanyPhotoCategory.name, id: Not(id) }, KEYWORD.COMPANY_PHOTO_CATEGORY)

    Object.keys(updateCompanyPhotoCategory).forEach((property) => {
      // eslint-disable-next-line
      dbCompanyPhotoCategory[property] = updateCompanyPhotoCategory[property]
    })

    return await this.manager.save(CompanyPhotoCategories, { ...dbCompanyPhotoCategory, updated_by: userId })
  }

  /**
   * Get one or all company photo categories from the database.
   * @param paginationData The pagination data including page number, limit, sorting column, and sorting type.
   * @param id The ID of the company photo category to fetch only one entity.
   * @returns The company photo category entities.
   */
  async getCompanyPhotoCategory (paginationData: PaginationDto, id?: number): Promise<CompanyPhotoCategories | { data: CompanyPhotoCategories[]; total: number }> {
    if (id) {
      const dbCompanyPhotoCategory = await findRecordOrThrowError<CompanyPhotoCategories>(this.manager, CompanyPhotoCategories, 'id', id)
      return dbCompanyPhotoCategory
    } else {
      const [data, total] = await this.manager.findAndCount(CompanyPhotoCategories, {
        order: {
          id: 'ASC'
        },
        take: paginationData.limit,
        skip: (paginationData.page - 1) * paginationData.limit
      })
      return { data, total }
    }
  }

  /**
   * Partially updates an existing company photo category's status.
   * @param id The ID of the company photo category to update.
   * @param status The status to be updated in the company photo category.
   * @returns The updated company photo category entity.
   */
  async updateCompanyPhotoCategoryStatus (id: number, status: companyPhotoCategoryStatus, userId: number): Promise<CompanyPhotoCategories> {
    const dbCompanyPhotoCategory = await findRecordOrThrowError<CompanyPhotoCategories>(this.manager, CompanyPhotoCategories, 'id', id)

    dbCompanyPhotoCategory.status = status
    return await this.manager.save(CompanyPhotoCategories, { ...dbCompanyPhotoCategory, updated_by: userId })
  }
}
