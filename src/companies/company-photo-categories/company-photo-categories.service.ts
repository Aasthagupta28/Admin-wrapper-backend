import { Injectable } from '@nestjs/common'
import { PaginationDto } from '../../utils/dtos/pagination.dto'
import { companyPhotoCategoryStatus } from '../enums/companies.enums'
import { CompanyPhotoCategoriesRepository } from './company-photo-categories.repository'
import { CompanyPhotoCategoryDto } from './dto/company-photo-category.dto'
import { CompanyPhotoCategories } from '@entities/administration/company-photo-categories/company-photo-categories.entity'

@Injectable()
export class CompanyPhotoCategoriesService {
  // eslint-disable-next-line
  constructor(private readonly companyPhotoCategoriesRepository: CompanyPhotoCategoriesRepository) {}

  /**
   * Creates a new company photo category in the database.
   * @param createCompanyPhotoCategoryDto The DTO containing company photo category information to create.
   * @returns The newly created company photo category entity.
   */
  async createCompanyPhotoCategory (createCompanyPhotoCategoryDto: CompanyPhotoCategoryDto, userId: number): Promise<CompanyPhotoCategories> {
    return await this.companyPhotoCategoriesRepository.createCompanyPhotoCategory(createCompanyPhotoCategoryDto, userId)
  }

  /**
   * Updates an existing company photo category in the database.
   * @param id The ID of the company photo category to update.
   * @param updateCompanyPhotoCategory The DTO containing updated company photo category information.
   * @returns The updated company photo category entity.
   */
  async updateCompanyPhotoCategory (id: number, updateCompanyPhotoCategory: CompanyPhotoCategoryDto, userId: number): Promise<CompanyPhotoCategories> {
    return await this.companyPhotoCategoriesRepository.updateCompanyPhotoCategory(id, updateCompanyPhotoCategory, userId)
  }

  /**
   * Get one or all company photo categories from the database.
   * @param paginationData Pagination data for paginating the results.
   * @param id The ID of the company photo category to fetch only one entity.
   * @returns The company photo category entities.
   */
  async getCompanyPhotoCategory (paginationData: PaginationDto, id?: number): Promise<CompanyPhotoCategories | { data: CompanyPhotoCategories[]; total: number }> {
    return await this.companyPhotoCategoriesRepository.getCompanyPhotoCategory(paginationData, id)
  }

  /**
   * Updates an existing company photo category status in the database.
   * @param id The ID of the company photo category to update.
   * @param status The status to be updated in the company photo category.
   * @returns The updated company photo category entity.
   */
  async updateCompanyPhotoCategoryStatus (id: number, status: companyPhotoCategoryStatus, userId: number): Promise<CompanyPhotoCategories> {
    return await this.companyPhotoCategoriesRepository.updateCompanyPhotoCategoryStatus(id, status, userId)
  }
}
