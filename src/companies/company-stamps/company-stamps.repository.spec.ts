import { Test, TestingModule } from '@nestjs/testing'
import { DataSource } from 'typeorm'
import { findRecordOrThrowError } from '../../utils/functions/database.helper'
import * as mock from '../../utils/mocks/companies.mock'
import { dataSourceMockFactory } from '../../utils/mocks/datasource.mock'
import { CompanyStamps } from '@entities/administration/company-stamps/company-stamps.entity'
import { CompanyStampsRepository } from './company-stamps.repository'

// Mock the findRecordOrThrowError function
jest.mock('../../utils/functions/database.helper') //eslint-disable-line

describe('Repository', () => {
  // Define variables to hold the instances of CompaniesRepository and CompaniesService
  let companyStampsRepository: CompanyStampsRepository

  // Set up the testing environment
  beforeEach(async () => {
    // Create a TestingModule with the necessary controllers and providers
    const module: TestingModule = await Test.createTestingModule({
      providers: [CompanyStampsRepository, { provide: DataSource, useFactory: dataSourceMockFactory }]
    }).compile()

    // Get an instance of CompaniesRepository from the TestingModule
    companyStampsRepository = module.get<CompanyStampsRepository>(CompanyStampsRepository)
  })

  describe('createCompanyStamp', () => {
    it('should create a new company stamp', async () => {
      companyStampsRepository.manager.create = jest.fn().mockReturnValue(mock.dbCompanyStamp) // eslint-disable-line
      companyStampsRepository.manager.save = jest.fn().mockResolvedValue(mock.dbCompanyStamp) // eslint-disable-line

      // Act: Call the method under test
      const result = await companyStampsRepository.createCompanyStamp(mock.companyStampDto)

      // Assert: Check the result and method invocations
      expect(result).toEqual(mock.dbCompanyStamp) // Check if the result matches the expected value
      expect(companyStampsRepository.manager.create).toHaveBeenCalledWith(CompanyStamps, mock.companyStampDto) // Check if the create method was called with the correct arguments
      expect(companyStampsRepository.manager.save).toHaveBeenCalledWith(CompanyStamps, mock.dbCompanyStamp) // Check if the save method was called with the correct arguments
    })
  })

  describe('updateCompanyStamp', () => {
    it('should update an existing company stamp', async () => {
      // Arrange: Mock the behavior of repository methods and prepare data
      const companyId = 1

      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mock.dbCompanyStamp) // eslint-disable-line
      jest.spyOn(companyStampsRepository.manager, 'save').mockResolvedValue(mock.dbCompanyStamp) // eslint-disable-line

      // Act: Call the method under test
      const result = await companyStampsRepository.updateCompanyStamp(companyId, mock.companyStampDto)

      // Assert: Check the result and method invocations
      expect(result).toEqual(mock.dbCompanyStamp) // Check if the result matches the expected value
      expect(companyStampsRepository.manager.save).toHaveBeenCalledWith(CompanyStamps, mock.dbCompanyStamp) // Check if the save method was called with the correct arguments
    })
  })

  describe('updateCompanyStampPartially', () => {
    it('should partially update an existing company stamp', async () => {
      // Arrange: Mock the behavior of repository methods and prepare data
      const companyId = 1

      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mock.dbCompanyStamp) // eslint-disable-line
      jest.spyOn(companyStampsRepository.manager, 'save').mockResolvedValue(mock.dbCompanyStamp) // eslint-disable-line

      // Act: Call the method under test
      const result = await companyStampsRepository.updateCompanyStampPartially(companyId, mock.companyStampDto)

      // Assert: Check the result and method invocations
      expect(result).toEqual(mock.dbCompanyStamp) // Check if the result matches the expected value
      expect(companyStampsRepository.manager.save).toHaveBeenCalledWith(CompanyStamps, mock.dbCompanyStamp) // Check if the save method was called with the correct arguments
    })
  })
})
