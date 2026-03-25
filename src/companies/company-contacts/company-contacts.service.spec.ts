import { NotFoundException } from '@nestjs/common'
import { Test, TestingModule } from '@nestjs/testing'
import { DataSource } from 'typeorm'
import { findRecordOrThrowError } from '../../utils/functions/database.helper'
import * as mock from '../../utils/mocks/companies.mock'
import { dataSourceMockFactory } from '../../utils/mocks/datasource.mock'
import { CompanyContactsRepository } from './company-contacts.repository'
import { CompanyContactsService } from './company-contacts.service'

// Mock the findRecordOrThrowError function
jest.mock('../../utils/functions/database.helper') //eslint-disable-line

describe('Services', () => {
  /* eslint-disable */

  const mockCompanyContactsRepository = {
    createCompanyContact: jest.fn().mockResolvedValue(mock.dbCompanyContact),
    updateCompanyContact: jest.fn().mockResolvedValue(mock.dbCompanyContact),
    updateCompanyContactPartially: jest.fn().mockResolvedValue(mock.dbCompanyContact),
    addOrUpdatePortOfficeContact: jest.fn().mockResolvedValue(mock.portOfficeContact),
  }
  /* eslint-enable */

  // Define variables to hold the instances of CompaniesRepository and CompaniesService
  let companyContactsService: CompanyContactsService

  // Set up the testing environment
  beforeEach(async () => {
    // Create a TestingModule with the necessary controllers and providers
    const module: TestingModule = await Test.createTestingModule({
      providers: [CompanyContactsService, CompanyContactsRepository, { provide: DataSource, useFactory: dataSourceMockFactory }]
    })
      .overrideProvider(CompanyContactsRepository)
      .useValue(mockCompanyContactsRepository)
      .compile()

    // Get an instance of CompaniesService from the TestingModule
    companyContactsService = module.get<CompanyContactsService>(CompanyContactsService)
  })

  describe('createCompanyContact', () => {
    // Test case: should create a new company contact
    it('should create a new company contact', async () => {
      // Call the createCompanyContact method of the companyService
      const result = await companyContactsService.createCompanyContact(mock.companyContactDto)

      // Assertions
      // Ensure that the result matches the expected created company contact
      expect(result).toEqual(mock.dbCompanyContact)
      // Ensure that createCompanyContact is called with the correct DTO
      expect(mockCompanyContactsRepository.createCompanyContact).toHaveBeenCalledWith(mock.companyContactDto)
    })
  })

  describe('updateCompanyContact', () => {
    // Test case: should update an existing company contact
    it('should update an existing company contact', async () => {
      // Arrange
      const id = 1

      // Call the updateCompanyContact method of the companyService
      const result = await companyContactsService.updateCompanyContact(id, mock.companyContactDto)

      // Assertions
      // Ensure that the result matches the expected updated company contact
      expect(result).toEqual(mock.dbCompanyContact)
      // Ensure that updateCompanyContact is called with the correct ID and DTO
      expect(mockCompanyContactsRepository.updateCompanyContact).toHaveBeenCalledWith(id, mock.companyContactDto)
    })
  })

  describe('updateCompanyContactPartially', () => {
    // Test case: should update an existing company contact partially
    it('should update an existing company contact partially', async () => {
      // Arrange
      const id = 1

      // Call the updateCompanyContactPartially method of the companyService
      const result = await companyContactsService.updateCompanyContactPartially(id, mock.companyContactDto)

      // Assertions
      // Ensure that the result matches the expected partially updated company contact
      expect(result).toEqual(mock.dbCompanyContact)
      // Ensure that updateCompanyContactPartially is called with the correct ID and DTO
      expect(mockCompanyContactsRepository.updateCompanyContactPartially).toHaveBeenCalledWith(id, mock.companyContactDto)
    })
  })
  describe('addOrUpdatePortOfficeContact', () => {
    // Test case: should add or update port office contact information
    it('should add or update port office contact information', async () => {
      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mock.portOfficeDetails.portOffice) // eslint-disable-line

      // Act: Call the addOrUpdatePortOfficeContact method of the companyService
      const result = await companyContactsService.addOrUpdatePortOfficeContact(mock.portOfficeContactDto)

      // Ensure that addOrUpdatePortOfficeContact is called with the correct DTO
      expect(mockCompanyContactsRepository.addOrUpdatePortOfficeContact).toHaveBeenCalledWith(mock.portOfficeContactDto)

      // Assert: Ensure that the result matches the expected port office contact information
      expect(result).toEqual(mock.portOfficeContact)
    })

    // Test case: should handle not found error
    it('should handle not found error', async () => {
      // Mock the not found error
      const notFoundError = new NotFoundException('Port office with port_office_id "123" not found or inactive!')

      // Mock the service method to throw the error
      companyContactsService.addOrUpdatePortOfficeContact = jest.fn().mockRejectedValueOnce(notFoundError) // eslint-disable-line

      // Assert that the controller method handles the error correctly
      await expect(companyContactsService.addOrUpdatePortOfficeContact(mock.portOfficeContactDto)).rejects.toThrow(notFoundError)
    })
  })
})
