import * as companyEntity from '@entities/administration/companies'
import * as entity from '@entities/administration/company-contacts'
import * as portOfficeEntity from '@entities/administration/port-offices/port-offices.entity'
import { Injectable } from '@nestjs/common'
import { PaginationDto, PaginationResponseDto } from '../../utils/dtos/pagination.dto'
import { findRecordOrThrowError } from '../../utils/functions/database.helper'
import { companyStatus } from '../enums/companies.enums'
import { portOfficeStatus } from '../enums/port-offices.enums'
import { CompanyContactsRepository } from './company-contacts.repository'
import { CompanyContactPartialDto } from './dto/company-contact-partial.dto'
import { CompanyContactDto } from './dto/company-contact.dto'
import { PortOfficeContactDto } from './dto/port-office-contact.dto'

@Injectable()
export class CompanyContactsService {
  // eslint-disable-next-line
  constructor(private readonly companyContactsRepository: CompanyContactsRepository) {}

  /**
   * Creates a new company contact in the database.
   * @param createCompanyContactDto The DTO containing company contact information to create.
   * @returns The newly created company contact entity.
   */
  async createCompanyContact (createCompanyContactDto: CompanyContactDto, userId: number): Promise<entity.CompanyContacts> {
    return await this.companyContactsRepository.createCompanyContact(createCompanyContactDto, userId)
  }

  /**
   * Updates an existing company contact in the database.
   * @param id The ID of the company contact to update.
   * @param updateCompanyContact The DTO containing updated company contact information.
   * @returns The updated company contact entity.
   */
  async updateCompanyContact (id: number, updateCompanyContact: CompanyContactDto, userId: number): Promise<entity.CompanyContacts> {
    return await this.companyContactsRepository.updateCompanyContact(id, updateCompanyContact, userId)
  }

  /**
   * Updates an existing company contact partially in the database.
   * @param id The ID of the company contact to update partially.
   * @param updateCompanyContact The DTO containing partially updated company contact information.
   * @returns The updated company contact entity.
   */
  async updateCompanyContactPartially (id: number, updateCompanyContact: CompanyContactPartialDto, userId: number): Promise<entity.CompanyContacts> {
    return await this.companyContactsRepository.updateCompanyContactPartially(id, updateCompanyContact, userId)
  }

  /**
   * Retrieves a paginated list of all company contacts from the database.
   * @param paginationInfo The DTO containing pagination information.
   * @returns A paginated list of company contacts.
   */
  async getAllCompanyContactsWithPagination (paginationInfo: PaginationDto, companyId: number): Promise<PaginationResponseDto> {
    await findRecordOrThrowError<companyEntity.Companies>(this.companyContactsRepository.manager, companyEntity.Companies, 'id', companyId, {
      status: companyStatus.Active
    })
    return await this.companyContactsRepository.getAllCompanyContactsWithPagination(paginationInfo, companyId)
  }

  /**
   * Adds or updates contact information for a port office in the database.
   * If a contact for the provided port office ID exists, it updates the existing contact.
   * If not, it adds a new contact for the port office with the provided ID.
   * @param portOfficeContactData The DTO containing port office contact information.
   * @returns A promise resolving to an object containing information about the added or updated port office contact.
   */
  async addOrUpdatePortOfficeContact (portOfficeContactData: PortOfficeContactDto, userId: number): Promise<entity.PortOfficeContacts> {
    await findRecordOrThrowError<portOfficeEntity.PortOffices>(this.companyContactsRepository.manager, portOfficeEntity.PortOffices, 'id', portOfficeContactData.port_office_id, {
      status: portOfficeStatus.Active
    })
    return await this.companyContactsRepository.addOrUpdatePortOfficeContact(portOfficeContactData, userId)
  }

  /**
   * Retrieves a paginated list of all port office contacts from the database.
   * @param paginationInfo The DTO containing pagination information.
   * @returns A paginated list of port office contacts.
   */
  async getAllPortOfficeContactsWithPagination (paginationInfo: PaginationDto, portOfficeId: number): Promise<PaginationResponseDto> {
    await findRecordOrThrowError<portOfficeEntity.PortOffices>(this.companyContactsRepository.manager, portOfficeEntity.PortOffices, 'id', portOfficeId, {
      status: portOfficeStatus.Active
    })
    return await this.companyContactsRepository.getAllPortOfficeContactsWithPagination(paginationInfo, portOfficeId)
  }
}
