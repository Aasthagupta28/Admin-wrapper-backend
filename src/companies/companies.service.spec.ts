import { ConflictException, NotFoundException } from '@nestjs/common'
import { Test, TestingModule } from '@nestjs/testing'
import { DataSource, Not } from 'typeorm'
import { findRecordOrThrowError } from '../utils/functions/database.helper'
import { mockAggregator } from '../utils/mocks/aggregators.mock'
import * as mock from '../utils/mocks/companies.mock'
import { dataSourceMockFactory } from '../utils/mocks/datasource.mock'
import { CompaniesRepository } from './companies.repository'
import { CompaniesService } from './companies.service'
import * as entity from '@entities/administration/companies'

// Mock the findRecordOrThrowError function
jest.mock('../utils/functions/database.helper') //eslint-disable-line

describe('CompaniesController', () => {
  /* eslint-disable */
  // Define a mock object for the CompaniesRepository
  const mockCompanyRepository = {
    findCompanyByConditions: jest.fn(),
    createCompanyBasicInfo: jest.fn().mockResolvedValue(mock.dbCompany),
    updateCompanyBasicInfo: jest.fn().mockResolvedValue(mock.dbCompany),
    getAllCompaniesWithPaginationAndFilter: jest.fn().mockResolvedValue(mock.getAllCompaniesResponse),
    getAllCompaniesEssentialInfoOnly: jest.fn().mockResolvedValue(mock.getEssentialInfoCompaniesResponse),
    updateCompanyPartially: jest.fn().mockResolvedValue(mock.dbCompany),
    createCompanyWebCheckIn: jest.fn().mockResolvedValue(mock.dbCompanyWebCheckIn),
    updateCompanyWebCheckIn: jest.fn().mockResolvedValue(mock.dbCompanyWebCheckIn),
    createCompanyMultiLanguage: jest.fn().mockResolvedValue(mock.dbCompanyMultiLanguage),
    updateCompanyMultiLanguage: jest.fn().mockResolvedValue(mock.dbCompanyMultiLanguage),
    updateCompanyCancellationAmendmentsFlags: jest.fn().mockResolvedValue(mock.dbCompany),
    addOrUpdateCompanyCommission: jest.fn().mockResolvedValue(mock.companyCommission),
    addOrUpdateCompanyMarineTraffic: jest.fn().mockResolvedValue(mock.companyMarineTraffic),
    addOrUpdateCompanyTexts: jest.fn().mockResolvedValue(mock.frontendContentGenericTranslations),
    getCompanyTextsByWebsite: jest.fn().mockResolvedValue(mock.frontendContentGenericTranslations),
    getAggregatorCompanies: jest.fn().mockResolvedValue(mock.aggregatorCompanies),
    getAggregatorCompaniesEssentialInfoOnly: jest.fn().mockResolvedValue([mock.aggregatorCompanyEssentialInfo]),
    deleteAggregatorCompany: jest.fn().mockResolvedValue({}),
    getAggregatorCompanyMappings: jest.fn().mockResolvedValue(mock.getAggregatorCompanyMappingResponse),
    updateAggregatorCompanyMappings: jest.fn().mockResolvedValue({}),
    importAggregatorsCompanies: jest.fn().mockResolvedValue({}),
    addCompanyIncentive: jest.fn().mockResolvedValue(mock.companyIncentive),
  }

  /* eslint-enable */
  let companyRepository: CompaniesRepository
  let companyService: CompaniesService

  // Set up the testing environment
  beforeEach(async () => {
    // Create a TestingModule with the necessary controllers and providers
    const module: TestingModule = await Test.createTestingModule({
      providers: [CompaniesService, CompaniesRepository, { provide: DataSource, useFactory: dataSourceMockFactory }]
    })
      .overrideProvider(CompaniesRepository)
      .useValue(mockCompanyRepository)
      .compile()

    companyService = module.get<CompaniesService>(CompaniesService)
    companyRepository = module.get<CompaniesRepository>(CompaniesRepository)
  })

  // Describe the test suite for the createCompanyBasicInfo method
  describe('createCompanyBasicInfo', () => {
    // Test case: should create a new company
    it('should create a new company', async () => {
      // Mock the findCompanyByConditions method to return null
      mockCompanyRepository.findCompanyByConditions.mockResolvedValue(null)
      // Call the createCompanyBasicInfo method of the CompaniesService
      const result = await companyService.createCompanyBasicInfo(mock.companyBasicInfoDto)
      // Assertions
      expect(result).toEqual(mock.dbCompany)
      expect(companyRepository.findCompanyByConditions).toHaveBeenCalledWith({
        code: mock.companyBasicInfoDto.code
      })
      expect(companyRepository.createCompanyBasicInfo).toHaveBeenCalledWith(mock.companyBasicInfoDto)
    })

    // Test case: should throw ConflictException if company code already exists
    it('should throw ConflictException if company code already exists', async () => {
      // re-initialize mock function to check count later
      mockCompanyRepository.createCompanyBasicInfo = jest.fn().mockResolvedValue(mock.dbCompany) // eslint-disable-line
      // Mock the findCompanyByConditions method to return a mock company
      mockCompanyRepository.findCompanyByConditions.mockResolvedValue(mock.dbCompany)
      // Call the createCompanyBasicInfo method of the CompaniesService
      await expect(companyService.createCompanyBasicInfo(mock.companyBasicInfoDto)).rejects.toThrow(ConflictException)
      // Assertions
      expect(companyRepository.findCompanyByConditions).toHaveBeenCalledWith({
        code: mock.companyBasicInfoDto.code
      })
      expect(companyRepository.createCompanyBasicInfo).not.toHaveBeenCalled()
    })
  })

  describe('updateCompanyBasicInfo', () => {
    // Test case: should update company basic info and return updated company
    it('should update company basic info and return updated company', async () => {
      // Mock the findCompanyByConditions method to return null (no duplicate company code)
      mockCompanyRepository.findCompanyByConditions.mockResolvedValue(null)
      // Mock the updateCompanyBasicInfo method of the CompaniesRepository to return the mock company
      mockCompanyRepository.updateCompanyBasicInfo.mockResolvedValue(mock.dbCompany)
      // Call the updateCompanyBasicInfo method of the CompaniesService
      const result = await companyService.updateCompanyBasicInfo(1, mock.companyBasicInfoDto)
      // Assertions
      expect(result).toEqual(mock.dbCompany)
      expect(mockCompanyRepository.findCompanyByConditions).toHaveBeenCalledWith({
        code: mock.companyBasicInfoDto.code,
        id: Not(1)
      })
      expect(mockCompanyRepository.updateCompanyBasicInfo).toHaveBeenCalledWith(1, mock.companyBasicInfoDto)
    })

    // Test case: should throw ConflictException if company code already exists
    it('should throw ConflictException if company code already exists', async () => {
      // re-initialize mock function to check count later
      mockCompanyRepository.updateCompanyBasicInfo = jest.fn().mockResolvedValue(mock.dbCompany) // eslint-disable-line
      // Mock the findCompanyByConditions method to return a mock company (duplicate company code)
      mockCompanyRepository.findCompanyByConditions.mockResolvedValue(mock.dbCompany)
      // Call the updateCompanyBasicInfo method of the CompaniesService and expect it to throw a ConflictException
      await expect(companyService.updateCompanyBasicInfo(1, mock.companyBasicInfoDto)).rejects.toThrow(ConflictException)
      // Assertions
      expect(mockCompanyRepository.findCompanyByConditions).toHaveBeenCalledWith({
        code: mock.companyBasicInfoDto.code,
        id: Not(1)
      })
      expect(mockCompanyRepository.updateCompanyBasicInfo).not.toHaveBeenCalled()
    })
  })

  describe('updateCompanyPartially', () => {
    // Test case: should update an existing company partially
    it('should update an existing company partially', async () => {
      // Arrange
      const id = 1

      const result = await companyService.updateCompanyPartially(id, mock.companyBasicInfoDto)
      // Assertions
      expect(mockCompanyRepository.updateCompanyPartially).toHaveBeenCalledWith(id, mock.companyBasicInfoDto)
      expect(result).toEqual(mock.dbCompany)
    })
  })

  describe('getAllCompaniesWithPaginationAndFilter', () => {
    // Test case: should return companies with pagination information
    it('should return companies with pagination information', async () => {
      // Arrange
      const result = await companyService.getAllCompaniesWithPaginationAndFilter(mock.mockPaginationDto)

      // Assertions
      // Ensure that the result matches the expected structure and values
      expect(result).toEqual({
        companies: mock.getAllCompaniesResponse[0],
        total: mock.getAllCompaniesResponse[1]
      })
      // Ensure that getAllCompaniesWithPaginationAndFilter is called with the correct arguments
      expect(mockCompanyRepository.getAllCompaniesWithPaginationAndFilter).toHaveBeenCalledWith(mock.mockPaginationDto)
    })
  })

  // Test case for getAllCompaniesEssentialInfoOnly
  describe('getAllCompaniesEssentialInfoOnly', () => {
    it('should retrieve all companies essential information and return success message', async () => {
      // Call the getAllCompaniesEssentialInfoOnly method
      const result = await companyService.getAllCompaniesEssentialInfoOnly()

      // Assert that repository.getAllCompaniesEssentialInfoOnly was called
      expect(mockCompanyRepository.getAllCompaniesEssentialInfoOnly).toHaveBeenCalled()

      // Assert the return value
      expect(result).toEqual(mock.getEssentialInfoCompaniesResponse)
    })
  })

  describe('createCompanyMultiLanguage', () => {
    // Test case: should create multi-language information for a company
    it('should create multi-language information for a company', async () => {
      // Call the createCompanyMultiLanguage method of the companyService
      const result = await companyService.createCompanyMultiLanguage(mock.companyMultiLanguageDto)

      // Assertions
      // Ensure that the result matches the expected created company multi-language
      expect(result).toEqual(mock.dbCompanyMultiLanguage)
      // Ensure that createCompanyMultiLanguage is called with the correct DTO
      expect(mockCompanyRepository.createCompanyMultiLanguage).toHaveBeenCalledWith(mock.companyMultiLanguageDto)
    })
  })

  describe('updateCompanyMultiLanguage', () => {
    // Test case: should update multi-language information for a company
    it('should update multi-language information for a company', async () => {
      // Arrange
      const id = 1

      // Call the updateCompanyMultiLanguage method of the companyService
      const result = await companyService.updateCompanyMultiLanguage(id, mock.companyMultiLanguageDto)

      // Ensure that the result matches the expected updated company multi-language
      expect(result).toEqual(mock.dbCompanyMultiLanguage)
      // Ensure that updateCompanyMultiLanguage is called with the correct ID and DTO
      expect(mockCompanyRepository.updateCompanyMultiLanguage).toHaveBeenCalledWith(id, mock.companyMultiLanguageDto)
    })
  })

  describe('updateCompanyCancellationAmendmentsFlags', () => {
    // Test case: should update cancellation amendment flags for a company
    it('should update cancellation amendment flags for a company', async () => {
      // Arrange
      const id = 1

      // Call the updateCompanyCancellationAmendmentsFlags method of the companyService
      const result = await companyService.updateCompanyCancellationAmendmentsFlags(id, mock.companyCancellationAmendmentFlagsDto)

      // Ensure that the result matches the expected updated company cancellation amendment flags
      expect(result).toEqual(mock.dbCompany)
      // Ensure that updateCompanyCancellationAmendmentsFlags is called with the correct ID and DTO
      expect(mockCompanyRepository.updateCompanyCancellationAmendmentsFlags).toHaveBeenCalledWith(id, mock.companyCancellationAmendmentFlagsDto)
    })
  })

  describe('addOrUpdateCompanyCommission', () => {
    // Test case: should add or update company commission information
    it('should add or update company commission information', async () => {
      // Act: Call the addOrUpdateCompanyCommission method of the companyService
      const result = await companyService.addOrUpdateCompanyCommission(mock.companyCommissionDto)

      // Ensure that addOrUpdateCompanyCommission is called with the correct DTO
      expect(mockCompanyRepository.addOrUpdateCompanyCommission).toHaveBeenCalledWith(mock.companyCommissionDto)

      // Assert: Ensure that the result matches the expected company commission information
      expect(result).toEqual(mock.companyCommission)
    })
  })

  describe('addOrUpdateCompanyMarineTraffic', () => {
    // Test case: should add or update company marine traffic information
    it('should add or update company marine traffic information', async () => {
      // Act: Call the addOrUpdateCompanyMarineTraffic method of the companyService
      const result = await companyService.addOrUpdateCompanyMarineTraffic(mock.companyMarineTrafficDto)

      // Ensure that addOrUpdateCompanyMarineTraffic is called with the correct DTO
      expect(mockCompanyRepository.addOrUpdateCompanyMarineTraffic).toHaveBeenCalledWith(mock.companyMarineTrafficDto)

      // Assert: Ensure that the result matches the expected company marine traffic information
      expect(result).toEqual(mock.companyMarineTraffic)
    })
  })

  describe('addOrUpdateCompanyTexts', () => {
    // Test case: should add or update company text information
    it('should add or update company text information', async () => {
      // Act: Call the addOrUpdateCompanyTexts method of the companyService
      const result = await companyService.addOrUpdateCompanyTexts(mock.companyTextsDto)

      // Ensure that addOrUpdateCompanyTexts is called with the correct DTO
      expect(mockCompanyRepository.addOrUpdateCompanyTexts).toHaveBeenCalledWith(mock.companyTextsDto)

      // Assert: Ensure that the result matches the expected company text information
      expect(result).toEqual(mock.frontendContentGenericTranslations)
    })
  })

  describe('getCompanyTextsByWebsite', () => {
    // Test case: should retrieve company texts by company ID and website ID
    it('should retrieve company texts by company ID and website ID', async () => {
      // Arrange
      const companyId = 1
      const websiteId = 1

      // Act: Call the getCompanyTextsByWebsite method of the companyService
      const result = await companyService.getCompanyTextsByWebsite(companyId, websiteId)

      // Assert: Ensure that the result matches the expected company texts
      expect(result).toEqual(mock.frontendContentGenericTranslations)

      // Ensure that getCompanyTextsByWebsite is called with the correct company ID and website ID
      expect(mockCompanyRepository.getCompanyTextsByWebsite).toHaveBeenCalledWith(companyId, websiteId)
    })
  })

  // Test suite for getAggregatorCompanies function
  describe('getAggregatorCompanies', () => {
    // Test case: should get all aggregator companies by aggregator ID and company ID with pagination
    it('should get all aggregator companies by aggregator ID and company ID with pagination', async () => {
      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mockAggregator).mockResolvedValueOnce(mock.dbCompany) // eslint-disable-line

      // Call the service method
      const result = await companyService.getAggregatorCompanies(mock.getAggregatorCompaniesDto)

      // Assertions
      expect(result).toEqual(mock.aggregatorCompanies)
      expect(companyRepository.getAggregatorCompanies).toHaveBeenCalledWith(mock.getAggregatorCompaniesDto)
    })

    // Test case: should get one aggregator company by aggregator ID and company ID
    it('should get one aggregator company by aggregator ID and company ID', async () => {
      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mockAggregator).mockResolvedValueOnce(mock.dbCompany) // eslint-disable-line

      // Mock implementation of companiesRepository.getAggregatorCompanies to return one company
      jest.spyOn(companyRepository, 'getAggregatorCompanies').mockResolvedValueOnce(mock.aggregatorCompany) // eslint-disable-line

      // Call the service method
      const result = await companyService.getAggregatorCompanies(mock.getAggregatorCompaniesDto)

      // Assertions
      expect(result).toEqual(mock.aggregatorCompany)
      expect(companyRepository.getAggregatorCompanies).toHaveBeenCalledWith(mock.getAggregatorCompaniesDto)
    })

    // Test case: should throw NOT FOUND exception for company
    it('should throw NOT FOUND exception for company', async () => {
      ;(findRecordOrThrowError as jest.Mock) // eslint-disable-line
        .mockResolvedValueOnce(mockAggregator)
        .mockRejectedValueOnce(new NotFoundException('Company not found')) // eslint-disable-line

      // Assertions
      await expect(companyService.getAggregatorCompanies(mock.getAggregatorCompaniesDto)).rejects.toThrow(NotFoundException)
    })

    // Test case: should throw NOT FOUND exception for aggregator
    it('should throw NOT FOUND exception for aggregator', async () => {
      ;(findRecordOrThrowError as jest.Mock).mockRejectedValueOnce(new NotFoundException('Aggregator not found')) // eslint-disable-line

      // Assertions
      await expect(companyService.getAggregatorCompanies(mock.getAggregatorCompaniesDto)).rejects.toThrow(NotFoundException)
    })
  })

  // Test suite for getAggregatorCompaniesEssentialInfoOnly function
  describe('getAggregatorCompaniesEssentialInfoOnly', () => {
    // Test case: should fetch all companies associated with a specified aggregator ID if provided
    it('should fetch all companies associated with a specified aggregator ID if provided', async () => {
      // Mock data
      const aggregatorCompanyId = 1

      // Call the service method
      const result = await companyService.getAggregatorCompaniesEssentialInfoOnly(aggregatorCompanyId)

      // Assertions
      // Ensure that getAggregatorCompaniesEssentialInfoOnly is called with the correct aggregator company ID
      expect(companyRepository.getAggregatorCompaniesEssentialInfoOnly).toHaveBeenCalledWith(aggregatorCompanyId)
      // Ensure that the result matches the expected list of aggregator companies
      expect(result).toEqual([mock.aggregatorCompanyEssentialInfo])
    })
  })

  describe('getAggregatorCompanyMappings', () => {
    // Retrieve mappings with pagination data and company ID
    it('should retrieve mappings between companies and aggregators with pagination data and company ID', async () => {
      // Call the service method
      const result = await companyService.getAggregatorCompanyMappings(mock.mockPaginationDto)

      // Assertions
      // Ensure that result matches expected GetAggregatorCompanyMappingResponse
      expect(result).toEqual(mock.getAggregatorCompanyMappingResponse)
      // Ensure that getAggregatorCompanyMappings is called with correct parameters
      expect(companyRepository.getAggregatorCompanyMappings).toHaveBeenCalledWith(mock.mockPaginationDto)
    })

    // Retrieve mappings with pagination data only
    it('should retrieve mappings between companies and aggregators with pagination data only', async () => {
      // Call the service method
      const result = await companyService.getAggregatorCompanyMappings(mock.mockPaginationDto)

      // Assertions
      // Ensure that result matches expected GetAggregatorCompanyMappingResponse
      expect(result).toEqual(mock.getAggregatorCompanyMappingResponse)
      // Ensure that getAggregatorCompanyMappings is called with correct parameters
      expect(companyRepository.getAggregatorCompanyMappings).toHaveBeenCalledWith(mock.mockPaginationDto)
    })
  })

  describe('updateAggregatorCompanyMappings', () => {
    // Test case: Update mappings between companies and aggregators
    it('should update mappings between companies and aggregators', async () => {
      // Call the service method
      const result = await companyService.updateAggregatorCompanyMappings(mock.updateAggregatorCompanyMappingData)

      // Assertions
      // Ensure that result is an empty object
      expect(result).toEqual({})
      // Ensure that updateAggregatorCompanyMappings is called with correct parameters
      expect(companyRepository.updateAggregatorCompanyMappings).toHaveBeenCalledWith(mock.updateAggregatorCompanyMappingData)
    })
  })

  describe('importAggregatorsCompanies', () => {
    // Test case: Import aggregators companies using provided data
    it('should import aggregators companies using provided data', async () => {
      // Call the service method
      const result = await companyService.importAggregatorsCompanies(mock.importAggregatorCompaniesData)

      // Assertions
      // Ensure that result is an empty object
      expect(result).toEqual({})
      // Ensure that importAggregatorsCompanies is called with correct parameters
      expect(companyRepository.importAggregatorsCompanies).toHaveBeenCalledWith(mock.importAggregatorCompaniesData)
    })
  })

  describe('deleteAggregatorCompany', () => {
    // Test case: Delete aggregator company by ID
    it('should delete aggregator company by ID', async () => {
      // Mock data
      const aggregatorCompanyId = 1

      // Mock findRecordOrThrowError to resolve
      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mock.aggregatorCompany) // eslint-disable-line

      // Call the service method
      const result = await companyService.deleteAggregatorCompany(aggregatorCompanyId)

      // Assertions
      // Ensure that result is an empty object
      expect(result).toEqual({})
      // Ensure that findRecordOrThrowError is called with correct parameters
      expect(findRecordOrThrowError).toHaveBeenCalledWith(companyRepository.manager, entity.AggregatorCompanies, 'id', aggregatorCompanyId)
      // Ensure that deleteAggregatorCompany is called with correct parameters
      expect(companyRepository.deleteAggregatorCompany).toHaveBeenCalledWith(mock.aggregatorCompany)
    })
  })

  describe('addCompanyIncentive', () => {
    // Test case: Successfully add company incentive
    it('should add a new company incentive with valid data', async () => {
      // Mock findRecordOrThrowError to resolve
      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mock.dbCompany) // eslint-disable-line

      // Act
      const result = await companyService.addCompanyIncentive(mock.companyIncentiveDto)

      // Assert
      expect(result).toEqual(mock.companyIncentive) // Ensure method returns the expected CompanyIncentive object
      expect(companyRepository.addCompanyIncentive).toHaveBeenCalledWith(mock.companyIncentiveDto) // Verify addCompanyIncentive called with correct parameters
    })

    // Test case: Error handling when company_id does not exist
    it('should throw an error if company_id does not exist', async () => {
      // Mock findRecordOrThrowError to resolve
      const error = new NotFoundException('Company not found')
      ;(findRecordOrThrowError as jest.Mock).mockRejectedValueOnce(error) // eslint-disable-line

      // Assertions
      await expect(companyService.addCompanyIncentive(mock.companyIncentiveDto)).rejects.toThrow(error)
    })
  })
})
