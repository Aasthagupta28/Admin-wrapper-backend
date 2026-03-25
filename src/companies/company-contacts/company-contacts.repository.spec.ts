import { Test, TestingModule } from '@nestjs/testing'
import { DataSource } from 'typeorm'
import { findRecordOrThrowError } from '../../utils/functions/database.helper'
import * as mock from '../../utils/mocks/companies.mock'
import { dataSourceMockFactory } from '../../utils/mocks/datasource.mock'
import * as entity from '@entities/administration/company-contacts'
import { CompanyContactsRepository } from './company-contacts.repository'

// Mock the findRecordOrThrowError function
jest.mock('../../utils/functions/database.helper') //eslint-disable-line

describe('Repository', () => {
  // Define variables to hold the instances of CompaniesRepository and CompaniesService
  let companyContactsRepository: CompanyContactsRepository

  // Set up the testing environment
  beforeEach(async () => {
    // Create a TestingModule with the necessary controllers and providers
    const module: TestingModule = await Test.createTestingModule({
      providers: [CompanyContactsRepository, { provide: DataSource, useFactory: dataSourceMockFactory }]
    }).compile()

    // Get an instance of CompaniesRepository from the TestingModule
    companyContactsRepository = module.get<CompanyContactsRepository>(CompanyContactsRepository)
  })

  describe('createCompanyContact', () => {
    it('should create a new company contact', async () => {
      companyContactsRepository.manager.create = jest.fn().mockReturnValue(mock.dbCompanyContact) // eslint-disable-line
      companyContactsRepository.manager.save = jest.fn().mockResolvedValue(mock.dbCompanyContact) // eslint-disable-line

      // Act: Call the method under test
      const result = await companyContactsRepository.createCompanyContact(mock.companyContactDto)

      // Assert: Check the result and method invocations
      expect(result).toEqual(mock.dbCompanyContact) // Check if the result matches the expected value
      expect(companyContactsRepository.manager.create).toHaveBeenCalledWith(entity.CompanyContacts, mock.companyContactDto) // Check if the create method was called with the correct arguments
      expect(companyContactsRepository.manager.save).toHaveBeenCalledWith(entity.CompanyContacts, mock.dbCompanyContact) // Check if the save method was called with the correct arguments
    })
  })

  describe('updateCompanyContact', () => {
    it('should update an existing company contact', async () => {
      // Arrange: Mock the behavior of repository methods and prepare data
      const companyId = 1
      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mock.dbCompanyContact) // eslint-disable-line
      jest.spyOn(companyContactsRepository.manager, 'save').mockResolvedValue(mock.dbCompanyContact) // eslint-disable-line

      // Act: Call the method under test
      const result = await companyContactsRepository.updateCompanyContact(companyId, mock.companyContactDto)

      // Assert: Check the result and method invocations
      expect(result).toEqual(mock.dbCompanyContact) // Check if the result matches the expected value
      expect(companyContactsRepository.manager.save).toHaveBeenCalledWith(entity.CompanyContacts, mock.dbCompanyContact) // Check if the save method was called with the correct arguments
    })
  })

  describe('updateCompanyContactPartially', () => {
    it('should partially update an existing company contact', async () => {
      // Arrange: Mock the behavior of repository methods and prepare data
      const companyId = 1
      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mock.dbCompanyContact) // eslint-disable-line
      jest.spyOn(companyContactsRepository.manager, 'save').mockResolvedValue(mock.dbCompanyContact) // eslint-disable-line

      // Act: Call the method under test
      const result = await companyContactsRepository.updateCompanyContactPartially(companyId, mock.companyContactDto)

      // Assert: Check the result and method invocations
      expect(result).toEqual(mock.dbCompanyContact) // Check if the result matches the expected value
      expect(companyContactsRepository.manager.save).toHaveBeenCalledWith(entity.CompanyContacts, mock.dbCompanyContact) // Check if the save method was called with the correct arguments
    })
  })
  describe('addOrUpdatePortOfficeContact', () => {
    it('should add port office contact information', async () => {
      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mock.portOfficeContact) // eslint-disable-line
      companyContactsRepository.manager.save = jest.fn().mockResolvedValueOnce(mock.portOfficeContact) // eslint-disable-line

      // Act
      const result = await companyContactsRepository.addOrUpdatePortOfficeContact({
        ...mock.portOfficeContactDto,
        port_office_contact_id: 1
      })

      // Assert
      expect(result).toEqual(mock.portOfficeContact)
    })

    it('should update port office contact information', async () => {
      companyContactsRepository.manager.create = jest.fn().mockResolvedValueOnce(mock.portOfficeContact) // eslint-disable-line
      companyContactsRepository.manager.save = jest.fn().mockResolvedValueOnce(mock.portOfficeContact) // eslint-disable-line

      // Act
      const result = await companyContactsRepository.addOrUpdatePortOfficeContact(mock.portOfficeContactDto)

      // Assert
      expect(result).toEqual(mock.portOfficeContact)
    })
  })
})
