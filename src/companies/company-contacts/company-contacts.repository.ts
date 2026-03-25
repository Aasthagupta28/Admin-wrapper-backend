import * as companyEntity from '@entities/administration/companies'
import * as entity from '@entities/administration/company-contacts'
import { Injectable } from '@nestjs/common'
import { InjectDataSource } from '@nestjs/typeorm'
import { DataSource, DeepPartial, FindOptionsWhere, Repository } from 'typeorm'
import { PaginationDto, PaginationResponseDto } from '../../utils/dtos/pagination.dto'
import { companySubModules } from '../../utils/enums/modules.enum'
import { calculateAndUpdateModulePercentage, findRecordOrThrowError, getSortingObject } from '../../utils/functions/database.helper'
import * as companyFieldConstants from '../constants/company-module-field.constants'
import { CompanyContactPartialDto } from './dto/company-contact-partial.dto'
import { CompanyContactDto } from './dto/company-contact.dto'
import { PortOfficeContactDto } from './dto/port-office-contact.dto'

@Injectable()
export class CompanyContactsRepository extends Repository<entity.CompanyContacts> {
  constructor (
    @InjectDataSource('administration_database')
    readonly dataSource: DataSource
  ) {
    super(companyEntity.CompanyContacts, dataSource.createEntityManager())
  }

  /**
   * Creates a new company contact in the database.
   * @param createCompanyContactDto The DTO containing company contact information.
   * @returns The newly created company contact entity.
   */
  async createCompanyContact (createCompanyContactDto: CompanyContactDto, userId: number): Promise<companyEntity.CompanyContacts> {
    const dbCompanyContact = this.manager.create(companyEntity.CompanyContacts, createCompanyContactDto)
    const response = await this.manager.save(companyEntity.CompanyContacts, { ...dbCompanyContact, created_by: userId })

    await calculateAndUpdateModulePercentage(
      this.manager,
      createCompanyContactDto,
      companyFieldConstants.companyContact,
      companySubModules.CompanyContact,
      response.company_id,
      true // isSubModule
    )
    return response
  }

  /**
   * Updates an existing company contact in the database.
   * @param id The ID of the company contact to update.
   * @param updateCompanyContact The DTO containing updated company contact information.
   * @returns The updated company contact entity.
   */
  async updateCompanyContact (id: number, updateCompanyContact: CompanyContactDto, userId: number): Promise<companyEntity.CompanyContacts> {
    const dbCompanyContact = await findRecordOrThrowError<companyEntity.CompanyContacts>(this.manager, companyEntity.CompanyContacts, 'id', id)

    Object.keys(updateCompanyContact).forEach((property) => {
      // eslint-disable-next-line
      dbCompanyContact[property] = updateCompanyContact[property]
    })

    await calculateAndUpdateModulePercentage(
      this.manager,
      updateCompanyContact,
      companyFieldConstants.companyContact,
      companySubModules.CompanyContact,
      id,
      true // isSubModule
    )

    return await this.manager.save(companyEntity.CompanyContacts, { ...dbCompanyContact, updated_by: userId })
  }

  /**
   * Partially updates an existing company contact's information.
   * @param id The ID of the company contact to update.
   * @param companyContactInfoToUpdate The DTO containing the partial company contact information to update.
   * @returns The updated company contact entity.
   */
  async updateCompanyContactPartially (id: number, companyContactInfoToUpdate: CompanyContactPartialDto, userId: number): Promise<companyEntity.CompanyContacts> {
    const dbCompanyContact = await findRecordOrThrowError<companyEntity.CompanyContacts>(this.manager, companyEntity.CompanyContacts, 'id', id)

    Object.keys(companyContactInfoToUpdate).forEach((property) => {
      // eslint-disable-next-line
      dbCompanyContact[property] = companyContactInfoToUpdate[property]
    })
    return await this.manager.save(companyEntity.CompanyContacts, { ...dbCompanyContact, updated_by: userId })
  }

  /**
   * Retrieves a paginated list of all company contacts from the database.
   * @param paginationInfo The DTO containing pagination information.
   * @returns A paginated list of company contacts.
   */
  async getAllCompanyContactsWithPagination (paginationInfo: PaginationDto, companyId: number): Promise<PaginationResponseDto> {
    // Find contacts along with their aggregator contact mappings
    const whereCond: FindOptionsWhere<companyEntity.CompanyContacts> = {
      company_id: companyId
    }
    const [data, total] = (await this.manager.findAndCount(companyEntity.CompanyContacts, {
      where: whereCond,
      order: {
        ...getSortingObject(paginationInfo.sort_column ?? 'id', paginationInfo.sort_type ?? 'ASC') // Sort based on pagination data
      },
      take: paginationInfo.limit, // Limit the number of records returned per page
      // If no contact_id is provided, calculate the number of records to skip based on pagination
      skip: (paginationInfo.page - 1) * paginationInfo.limit // Skip the calculated number of records based on pagination
    })) as [companyEntity.CompanyContacts[], number]
    return { data, total }
  }

  /**
   * Adds or updates contact information for a port office in the database.
   * If a contact for the provided port office ID exists, it updates the existing contact.
   * If not, it adds a new contact for the port office with the provided ID.
   * @param portOfficeContactData The DTO containing port office contact information.
   * @returns A promise resolving to an object containing information about the added or updated port office contact.
   */
  async addOrUpdatePortOfficeContact (portOfficeContactData: PortOfficeContactDto, userId: number): Promise<entity.PortOfficeContacts> {
    // Initialize response object
    let response: entity.PortOfficeContacts

    // If port office ID is provided, update existing port office contact
    if (portOfficeContactData.port_office_contact_id) {
      // Retrieve existing port office contact from database
      const dbPortOfficeContact = await findRecordOrThrowError<entity.PortOfficeContacts>(this.manager, entity.PortOfficeContacts, 'id', portOfficeContactData.port_office_id)

      // Update port office contact properties with data from DTO
      Object.keys(portOfficeContactData).forEach((property) => {
        // eslint-disable-next-line
        dbPortOfficeContact[property] = portOfficeContactData[property]
      })

      // Save updated port office contact
      response = await this.manager.save(entity.PortOfficeContacts, { ...dbPortOfficeContact, updated_by: userId })
    } else {
      // If port office ID is not provided, create a new port office contact
      const newPortOfficeContact = this.manager.create(entity.PortOfficeContacts, portOfficeContactData as DeepPartial<entity.PortOfficeContacts>)

      // Save the new port office contact
      response = await this.manager.save(entity.PortOfficeContacts, { ...newPortOfficeContact, created_by: userId })
    }

    // Return the response object containing information about the added or updated port office contact
    return response
  }

  /**
   * Retrieves a paginated list of all port office contacts from the database.
   * @param paginationInfo The DTO containing pagination information.
   * @returns A paginated list of port office contacts.
   */
  async getAllPortOfficeContactsWithPagination (paginationInfo: PaginationDto, portOfficeId: number): Promise<PaginationResponseDto> {
    // Find contacts along with their aggregator contact mappings
    const whereCond: FindOptionsWhere<entity.PortOfficeContacts> = {
      port_office_id: portOfficeId
    }
    const [data, total] = (await this.manager.findAndCount(entity.PortOfficeContacts, {
      where: whereCond,
      order: {
        ...getSortingObject(paginationInfo.sort_column ?? 'port_office_contact_id', paginationInfo.sort_type ?? 'ASC') // Sort based on pagination data
      },
      take: paginationInfo.limit, // Limit the number of records returned per page
      // If no contact_id is provided, calculate the number of records to skip based on pagination
      skip: (paginationInfo.page - 1) * paginationInfo.limit // Skip the calculated number of records based on pagination
    })) as [entity.PortOfficeContacts[], number]
    return { data, total }
  }
}
