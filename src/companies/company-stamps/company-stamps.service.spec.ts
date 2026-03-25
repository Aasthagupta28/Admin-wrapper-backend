import { Test, TestingModule } from '@nestjs/testing'
import { DataSource } from 'typeorm'
import * as mock from '../../utils/mocks/companies.mock'
import { dataSourceMockFactory } from '../../utils/mocks/datasource.mock'
import { CompaniesRepository } from '../companies.repository'
import { CompaniesService } from '../companies.service'
import { CompanyStampsRepository } from './company-stamps.repository'
import { CompanyStampsService } from './company-stamps.service'

// Mock the findRecordOrThrowError function
jest.mock('../../utils/functions/database.helper') //eslint-disable-line

describe('Services', () => {
  /* eslint-disable */
  const mockCompanyRepository = {
    createCompanyBasicInfo: jest.fn().mockResolvedValue(mock.dbCompany),
  }
  const mockCompanyStampsRepository = {
    createCompanyStamp: jest.fn().mockResolvedValue(mock.dbCompanyStamp),
    updateCompanyStamp: jest.fn().mockResolvedValue(mock.dbCompanyStamp),
    updateCompanyStampPartially: jest.fn().mockResolvedValue(mock.dbCompanyStamp),
  }

  /* eslint-enable */

  // Define variables to hold the instances of CompaniesRepository and CompaniesService

  let companyStampsService: CompanyStampsService

  // Set up the testing environment
  beforeEach(async () => {
    // Create a TestingModule with the necessary controllers and providers
    const module: TestingModule = await Test.createTestingModule({
      providers: [CompaniesService, CompaniesRepository, CompanyStampsService, CompanyStampsRepository, { provide: DataSource, useFactory: dataSourceMockFactory }]
    })
      // Override the provider for CompaniesRepository
      .overrideProvider(CompaniesRepository)
      // Provide the mock value for CompaniesRepository
      .useValue(mockCompanyRepository)
      //
      .overrideProvider(CompanyStampsRepository)
      .useValue(mockCompanyStampsRepository)
      .compile()

    // Get an instance of CompaniesService from the TestingModule
    companyStampsService = module.get<CompanyStampsService>(CompanyStampsService)
  })
  describe('createCompanyStamp', () => {
    // Test case: should create a new company stamp
    it('should create a new company stamp', async () => {
      // Call the createCompanyStamp method of the companyService
      const result = await companyStampsService.createCompanyStamp(mock.companyStampDto)
      // Assertions
      // Ensure that the result matches the expected created company stamp
      expect(result).toEqual(mock.dbCompanyStamp)
      // Ensure that createCompanyStamp is called with the correct DTO
      expect(mockCompanyStampsRepository.createCompanyStamp).toHaveBeenCalledWith(mock.companyStampDto)
    })
  })

  describe('updateCompanyStamp', () => {
    // Test case: should update an existing company stamp
    it('should update an existing company stamp', async () => {
      // Arrange
      const id = 1
      mockCompanyRepository.createCompanyBasicInfo = jest.fn().mockResolvedValue(mock.dbCompany) // eslint-disable-line

      // Call the updateCompanyStamp method of the companyService
      const result = await companyStampsService.updateCompanyStamp(id, mock.companyStampDto)

      // Assertions
      // Ensure that the result matches the expected updated company stamp
      expect(result).toEqual(mock.dbCompanyStamp)
      // Ensure that updateCompanyStamp is called with the correct ID and DTO
      expect(mockCompanyStampsRepository.updateCompanyStamp).toHaveBeenCalledWith(id, mock.companyStampDto)
    })
  })

  describe('updateCompanyStampPartially', () => {
    // Test case: should update an existing company stamp partially
    it('should update an existing company stamp partially', async () => {
      // Arrange
      const id = 1

      // Call the updateCompanyStampPartially method of the companyService
      const result = await companyStampsService.updateCompanyStampPartially(id, mock.companyStampDto)

      // Assertions
      // Ensure that the result matches the expected partially updated company stamp
      expect(result).toEqual(mock.dbCompanyStamp)
      // Ensure that updateCompanyStampPartially is called with the correct ID and DTO
      expect(mockCompanyStampsRepository.updateCompanyStampPartially).toHaveBeenCalledWith(id, mock.companyStampDto)
    })
  })
})
