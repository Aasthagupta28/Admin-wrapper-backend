import { ConflictException, NotFoundException } from '@nestjs/common'
import { Test, TestingModule } from '@nestjs/testing'
import { DataSource, In } from 'typeorm'
import * as aggregatorsEntity from '@entities/administration/aggregators'
import { softDeleteStatus } from '../common/enums/common.enums'
import { findRecordOrThrowError } from '../utils/functions/database.helper'
import * as mock from '../utils/mocks/companies.mock'
import { dataSourceMockFactory } from '../utils/mocks/datasource.mock'
import { dbModulePercentages } from '../utils/mocks/vessels.mock'
import { CompaniesRepository } from './companies.repository'
import * as entity from '@entities/administration/companies'

// Mock the findRecordOrThrowError function
jest.mock('../utils/functions/database.helper') //eslint-disable-line

describe('CompaniesController', () => {
  // Define variables to hold the instances of CompaniesRepository and CompaniesService
  let companiesRepository: CompaniesRepository

  // Set up the testing environment
  beforeEach(async () => {
    // Create a TestingModule with the necessary controllers and providers
    const module: TestingModule = await Test.createTestingModule({
      providers: [CompaniesRepository, { provide: DataSource, useFactory: dataSourceMockFactory }]
    }).compile()

    // Get an instance of CompaniesRepository from the TestingModule
    companiesRepository = module.get<CompaniesRepository>(CompaniesRepository)
  })

  describe('createCompanyBasicInfo', () => {
    it('should create new company basic information', async () => {
      // Arrange: Mock the behavior of repository methods
      jest.spyOn(companiesRepository, 'create').mockReturnValue(mock.dbCompany) // eslint-disable-line
      jest.spyOn(companiesRepository, 'save').mockResolvedValue(mock.dbCompany) // eslint-disable-line

      // Act: Call the method under test
      const result = await companiesRepository.createCompanyBasicInfo(mock.companyBasicInfoDto)

      // Assert: Check the result and method invocations
      expect(result).toEqual(mock.dbCompany) // Check if the result matches the expected value
      // expect(companiesRepository.create).toHaveBeenCalledWith(mock.companyBasicInfoDto) // Check if the create method was called with the correct arguments
      expect(companiesRepository.save).toHaveBeenCalledWith(mock.companyBasicInfoDto) // Check if the save method was called with the correct arguments
    })
  })

  describe('updateCompanyBasicInfo', () => {
    it('should update existing company basic information', async () => {
      // Arrange: Mock the behavior of repository methods and prepare data
      const companyId = 1

      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mock.dbCompany) // eslint-disable-line
      jest.spyOn(companiesRepository, 'save').mockResolvedValue(mock.dbCompany) // eslint-disable-line

      // Act: Call the method under test
      const result = await companiesRepository.updateCompanyBasicInfo(companyId, mock.companyBasicInfoDto)

      // Assert: Check the result and method invocations
      expect(result).toEqual(mock.dbCompany) // Check if the result matches the expected value
      expect(companiesRepository.save).toHaveBeenCalledWith(mock.dbCompany) // Check if the save method was called with the correct arguments
    })
  })

  describe('getAllCompaniesWithPaginationAndFilter', () => {
    it('should retrieve paginated and filtered list of all companies', async () => {
      // Arrange: Mock the behavior of repository method
      const totalCountMock = 20 // Mock total count of companies
      companiesRepository.manager.find = jest.fn().mockResolvedValue(dbModulePercentages) // eslint-disable-line
      jest.spyOn(companiesRepository, 'findAndCount').mockResolvedValueOnce([[mock.dbCompany, mock.dbCompany], totalCountMock]) // eslint-disable-line

      // Act: Call the method under test
      const result = await companiesRepository.getAllCompaniesWithPaginationAndFilter(mock.mockPaginationDto)

      // Assert: Check the result and method invocation
      expect(result[0]).toEqual([mock.dbCompany, mock.dbCompany]) // Check if the returned companies match the expected value
      expect(result[1]).toEqual(totalCountMock) // Check if the returned total count matches the expected value
      expect(companiesRepository.findAndCount).toHaveBeenCalledWith({
        order: {
          is_new: 'DESC'
        },
        take: 10,
        skip: 0,
        relations: ['aggregator_company_mappings', 'aggregator_company_mappings.aggregator_company']
      }) // Check if the findAndCount method was called with the correct arguments
    })
  })

  // Test case for getAllCompaniesEssentialInfoOnly
  describe('getAllCompaniesEssentialInfoOnly', () => {
    it('should retrieve all companies essential information and return success message', async () => {
      // Mock the behavior of the repository method find
      jest.spyOn(companiesRepository, 'find').mockResolvedValueOnce(mock.getEssentialInfoCompaniesResponse) // eslint-disable-line

      // Call the getAllCompaniesEssentialInfoOnly method
      const result = await companiesRepository.getAllCompaniesEssentialInfoOnly()

      // Assert that repository.find was called with the correct parameters
      expect(companiesRepository.find).toHaveBeenCalledWith({
        where: { status: softDeleteStatus.Active },
        order: {
          name: 'ASC'
        },
        select: ['id', 'name', 'code']
      })

      // Assert the return value
      expect(result).toEqual(mock.getEssentialInfoCompaniesResponse)
    })
  })

  describe('updateCompanyPartially', () => {
    it("should partially update an existing company's information", async () => {
      // Arrange: Mock the behavior of repository methods and prepare data
      const companyId = 1

      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mock.dbCompany) // eslint-disable-line
      jest.spyOn(companiesRepository, 'save').mockResolvedValue(mock.dbCompany) // eslint-disable-line

      // Act: Call the method under test
      const result = await companiesRepository.updateCompanyPartially(companyId, mock.companyBasicInfoDto)

      // Assert: Check the result and method invocations
      expect(result).toEqual(mock.dbCompany) // Check if the result matches the expected value
      expect(companiesRepository.save).toHaveBeenCalledWith(mock.dbCompany) // Check if the save method was called with the correct arguments
    })
  })

  describe('findCompanyByConditions', () => {
    it('should find a company by specified conditions', async () => {
      // Arrange: Mock the behavior of repository method and prepare data
      const conditions = {
        company_id: 1
      }

      jest.spyOn(companiesRepository, 'findOne').mockResolvedValue(mock.dbCompany) // eslint-disable-line

      // Act: Call the method under test
      const result = await companiesRepository.findCompanyByConditions(conditions)

      // Assert: Check the result and method invocation
      expect(result).toEqual(mock.dbCompany) // Check if the result matches the expected value
      expect(companiesRepository.findOne).toHaveBeenCalledWith({
        where: conditions
      }) // Check if the findOne method was called with the correct arguments
    })
  })

  describe('createCompanyWebCheckIn', () => {
    it('should create a new company web check-in', async () => {
      // Mocking the behavior of manager.create and manager.save
      companiesRepository.manager.create = jest.fn().mockReturnValue(mock.dbCompanyWebCheckIn) // eslint-disable-line
      companiesRepository.manager.save = jest.fn().mockResolvedValue(mock.dbCompanyWebCheckIn) // eslint-disable-line

      // Act: Call the method under test
      const result = await companiesRepository.createCompanyWebCheckIn(mock.companyWebCheckInDto)

      // Assert: Check the result and method invocations
      expect(result).toEqual(mock.dbCompanyWebCheckIn) // Check if the result matches the expected value
      expect(companiesRepository.manager.create).toHaveBeenCalledWith(entity.CompanyWebCheckInDetails, mock.companyWebCheckInDto) // Check if the create method was called with the correct arguments
      expect(companiesRepository.manager.save).toHaveBeenCalledWith(entity.CompanyWebCheckInDetails, mock.dbCompanyWebCheckIn) // Check if the save method was called with the correct arguments
    })
  })

  describe('updateCompanyWebCheckIn', () => {
    it('should update an existing company web check-in', async () => {
      // Arrange: Mock the behavior of repository methods and prepare data
      const companyId = 1

      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mock.dbCompanyWebCheckIn) // eslint-disable-line
      jest.spyOn(companiesRepository.manager, 'save').mockResolvedValue(mock.dbCompanyWebCheckIn) // eslint-disable-line

      // Act: Call the method under test
      const result = await companiesRepository.updateCompanyWebCheckIn(companyId, mock.companyWebCheckInDto)

      // Assert: Check the result and method invocations
      expect(result).toEqual(mock.dbCompanyWebCheckIn) // Check if the result matches the expected value
      expect(companiesRepository.manager.save).toHaveBeenCalledWith(entity.CompanyWebCheckInDetails, mock.dbCompanyWebCheckIn) // Check if the save method was called with the correct arguments
    })
  })

  describe('createCompanyMultiLanguage', () => {
    it('should create new company multi-language information', async () => {
      // Mocking the behavior of manager.existsBy to return false
      companiesRepository.manager.existsBy = jest.fn().mockResolvedValue(false) // eslint-disable-line

      // Mocking the behavior of manager.create and manager.save
      companiesRepository.manager.create = jest.fn().mockReturnValue(mock.dbCompanyMultiLanguage) // eslint-disable-line
      companiesRepository.manager.save = jest.fn().mockResolvedValue(mock.dbCompanyMultiLanguage) // eslint-disable-line

      // Act
      const result = await companiesRepository.createCompanyMultiLanguage(mock.companyMultiLanguageDto)

      // Assert
      expect(result).toEqual(mock.dbCompanyMultiLanguage)
      expect(companiesRepository.manager.create).toHaveBeenCalledWith(entity.CompanyMl, mock.companyMultiLanguageDto)
      expect(companiesRepository.manager.save).toHaveBeenCalledWith(entity.CompanyMl, mock.dbCompanyMultiLanguage)
    })

    it('should throw ConflictException if record already exists', async () => {
      // Mocking the behavior of manager.existsBy to return true
      companiesRepository.manager.existsBy = jest.fn().mockResolvedValue(true) // eslint-disable-line

      // Act and Assert
      await expect(companiesRepository.createCompanyMultiLanguage(mock.companyMultiLanguageDto)).rejects.toThrow(ConflictException)
    })
  })

  describe('updateCompanyMultiLanguage', () => {
    it('should update existing company multi-language information', async () => {
      // Mocking the behavior of checkIfRecordExistsInDb to return the mock entity
      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mock.dbCompanyMultiLanguage) // eslint-disable-line

      // Mocking the behavior of manager.save
      companiesRepository.manager.save = jest.fn().mockResolvedValue(mock.dbCompanyMultiLanguage) // eslint-disable-line

      // Act
      const result = await companiesRepository.updateCompanyMultiLanguage(1, mock.companyMultiLanguageDto)

      // Assert
      expect(result).toEqual(mock.dbCompanyMultiLanguage)
      expect(companiesRepository.manager.save).toHaveBeenCalledWith(entity.CompanyMl, mock.dbCompanyMultiLanguage)
    })

    it('should throw NotFoundException if record does not exist', async () => {
      // Mocking the behavior of checkIfRecordExistsInDb to return null
      // eslint-disable-next-line
      ;(findRecordOrThrowError as jest.Mock).mockImplementation(() => {
        throw new NotFoundException()
      })

      // Act and Assert
      await expect(companiesRepository.updateCompanyMultiLanguage(1, mock.companyMultiLanguageDto)).rejects.toThrow(NotFoundException)
    })
  })

  describe('updateCompanyCancellationAmendmentsFlags', () => {
    it("should partially update an existing company's information", async () => {
      // Arrange: Mock the behavior of repository methods and prepare data
      const companyId = 1

      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mock.dbCompany) // eslint-disable-line
      companiesRepository.save = jest.fn().mockResolvedValue(mock.dbCompany) // eslint-disable-line

      // Act: Call the method under test
      const result = await companiesRepository.updateCompanyCancellationAmendmentsFlags(companyId, mock.companyCancellationAmendmentFlagsDto)

      // Assert: Check the result and method invocations
      expect(result).toEqual(mock.dbCompany) // Check if the result matches the expected value
      expect(companiesRepository.save).toHaveBeenCalledWith(mock.dbCompany) // Check if the save method was called with the correct arguments
    })
  })

  describe('addOrUpdateCompanyCommission', () => {
    it('should add company commission information', async () => {
      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mock.companyCommission) // eslint-disable-line
      companiesRepository.manager.save = jest.fn().mockResolvedValueOnce(mock.companyCommission) // eslint-disable-line
      // (
      //   // eslint-disable-line
      //   updateModulePercentages as jest.Mock
      // )
      // .mockResolvedValueOnce({}) // eslint-disable-line

      // Act
      const result = await companiesRepository.addOrUpdateCompanyCommission({
        ...mock.companyCommissionDto,
        id: 1
      })

      // Assert
      expect(result).toEqual(mock.companyCommission)
    })

    it('should update company commission information', async () => {
      companiesRepository.manager.create = jest.fn().mockResolvedValueOnce(mock.companyCommission) // eslint-disable-line
      companiesRepository.manager.save = jest.fn().mockResolvedValueOnce(mock.companyCommission) // eslint-disable-line

      // Act
      const result = await companiesRepository.addOrUpdateCompanyCommission(mock.companyCommissionDto)

      // Assert
      expect(result).toEqual(mock.companyCommission)
    })
  })

  describe('addOrUpdateCompanyMarineTraffic', () => {
    it('should add company marine traffic information', async () => {
      ;(findRecordOrThrowError as jest.Mock).mockResolvedValueOnce(mock.companyMarineTraffic) // eslint-disable-line
      // eslint-disable-next-line
      companiesRepository.manager.save = jest.fn().mockResolvedValueOnce(mock.companyMarineTraffic)
      // (
      //   // eslint-disable-line
      //   updateModulePercentages as jest.Mock,
      // )
      // .mockResolvedValueOnce({}) // eslint-disable-line

      // Act
      const result = await companiesRepository.addOrUpdateCompanyMarineTraffic({
        ...mock.companyMarineTrafficDto,
        company_marine_traffic_id: 1
      })

      // Assert
      expect(result).toEqual(mock.companyMarineTraffic)
    })

    it('should update company marine traffic information', async () => {
      companiesRepository.manager.create = jest.fn().mockResolvedValueOnce(mock.companyMarineTraffic) // eslint-disable-line
      companiesRepository.manager.save = jest.fn().mockResolvedValueOnce(mock.companyMarineTraffic) // eslint-disable-line
      // (
      //   // eslint-disable-line
      //   updateModulePercentages as jest.Mock
      // )
      // .mockResolvedValueOnce({}) // eslint-disable-line

      // Act
      const result = await companiesRepository.addOrUpdateCompanyMarineTraffic(mock.companyMarineTrafficDto)

      // Assert
      expect(result).toEqual(mock.companyMarineTraffic)
    })
  })

  // NOTE: Content Management moved to Payload CMS Admin.
  // Repository tests for company text methods were removed alongside those methods.

  // Test suite for getAggregatorCompanies method
  describe('getAggregatorCompanies', () => {
    // Test case: should fetch a single aggregator company by company ID
    it('should fetch a single aggregator company by company ID', async () => {
      // Mock the behavior of manager.findOne method
      jest.spyOn(companiesRepository.manager, 'findOne').mockResolvedValueOnce(mock.aggregatorCompany) // eslint-disable-line

      // Call the repository method
      const result = await companiesRepository.getAggregatorCompanies({
        ...mock.getAggregatorCompaniesDto,
        aggregator_company_id: 1
      })

      // Assertions
      // Ensure that manager.findOne is called with the correct parameters
      expect(companiesRepository.manager.findOne).toHaveBeenCalledWith(entity.AggregatorCompanies, {
        where: { id: 1 },
        relations: ['aggregator']
      })
      // Ensure that the result matches the expected single aggregator company
      expect(result).toEqual(mock.aggregatorCompany)
    })

    // Test case: should throw NotFoundException if no aggregator company is found by company ID
    it('should throw NotFoundException if no aggregator company is found by company ID', async () => {
      // Mock the behavior of manager.findOne method to return undefined
      jest.spyOn(companiesRepository.manager, 'findOne').mockResolvedValueOnce(null) // eslint-disable-line

      // Call the repository method and expect it to throw
      await expect(
        companiesRepository.getAggregatorCompanies({
          ...mock.getAggregatorCompaniesDto,
          aggregator_company_id: 1
        })
      ).rejects.toThrow(NotFoundException)

      // Ensure that manager.findOne is called with the correct parameters
      expect(companiesRepository.manager.findOne).toHaveBeenCalledWith(entity.AggregatorCompanies, {
        where: { id: 1 },
        relations: ['aggregator']
      })
    })

    // Test case: should fetch paginated aggregator companies by aggregator ID
    it('should fetch paginated aggregator companies by aggregator ID', async () => {
      // Mock the behavior of manager.findAndCount method
      jest.spyOn(companiesRepository.manager, 'findAndCount').mockResolvedValueOnce([mock.aggregatorCompanies, 5]) // eslint-disable-line

      // Call the repository method
      const result = await companiesRepository.getAggregatorCompanies(mock.getAggregatorCompaniesDto)

      // Assertions
      // Ensure that manager.findAndCount is called with the correct parameters
      expect(companiesRepository.manager.findAndCount).toHaveBeenCalledWith(entity.AggregatorCompanies, {
        where: {
          aggregator_id: 1
        },
        relations: ['aggregator', 'aggregator_company_mappings'],
        order: expect.any(Object),
        take: 10,
        skip: 0
      })
      // Ensure that the result matches the expected paginated aggregator companies
      expect(result).toEqual({ companies: mock.aggregatorCompanies, total: 5 })
    })
  })

  // Test suite for getAggregatorCompaniesEssentialInfoOnly method
  describe('getAggregatorCompaniesEssentialInfoOnly', () => {
    // Test case: should fetch all aggregator companies when no aggregator ID is provided
    it('should fetch all aggregator companies when no aggregator ID is provided', async () => {
      // Mock the behavior of manager.find method
      jest.spyOn(companiesRepository.manager, 'find').mockResolvedValueOnce([mock.aggregatorCompanyEssentialInfo]) // eslint-disable-line

      // Call the repository method
      const result = await companiesRepository.getAggregatorCompaniesEssentialInfoOnly()

      // Assertions
      // Ensure that manager.find is called with the correct parameters
      expect(companiesRepository.manager.find).toHaveBeenCalledWith(entity.AggregatorCompanies, {
        where: {},
        order: {
          name: 'ASC'
        },
        select: ['id', 'name', 'code']
      })
      // Ensure that the result matches the expected fetched aggregator companies
      expect(result).toEqual([mock.aggregatorCompanyEssentialInfo])
    })

    // Test case: should fetch aggregator companies filtered by aggregator ID if provided
    it('should fetch aggregator companies filtered by aggregator ID if provided', async () => {
      // Mock data
      const aggregatorId = 1

      // Mock the behavior of manager.find method
      jest.spyOn(companiesRepository.manager, 'find').mockResolvedValueOnce([mock.aggregatorCompanyEssentialInfo]) // eslint-disable-line

      // Call the repository method
      const result = await companiesRepository.getAggregatorCompaniesEssentialInfoOnly(aggregatorId)

      // Assertions
      // Ensure that manager.find is called with the correct parameters including aggregatorId in where clause
      expect(companiesRepository.manager.find).toHaveBeenCalledWith(entity.AggregatorCompanies, {
        where: {
          aggregator_id: aggregatorId
        },
        order: {
          name: 'ASC'
        },
        select: ['id', 'name', 'code']
      })
      // Ensure that the result matches the expected fetched aggregator companies
      expect(result).toEqual([mock.aggregatorCompanyEssentialInfo])
    })
  })

  // Test suite for getAggregatorCompanyMappings method
  describe('getAggregatorCompanyMappings', () => {
    // Test case: should retrieve paginated company data along with associated aggregator companies
    it('should retrieve paginated company data along with associated aggregator companies', async () => {
      // Mock the behavior of this.findAndCount and this.manager.createQueryBuilder methods
      companiesRepository.findAndCount = jest // eslint-disable-line
        .fn()
        .mockResolvedValueOnce([mock.getAggregatorCompanyMappingResponse.companies.data, mock.getAggregatorCompanyMappingResponse.companies.total]) // eslint-disable-line
      // eslint-disable-next-line
      companiesRepository.manager.createQueryBuilder = jest.fn().mockReturnValueOnce({
        innerJoinAndSelect: jest.fn().mockReturnThis(), // eslint-disable-line
        leftJoinAndSelect: jest.fn().mockReturnThis(), // eslint-disable-line
        getMany: jest.fn().mockResolvedValueOnce(mock.getAggregatorCompanyMappingResponse.aggregatorCompanies), // eslint-disable-line
      })

      // Call the repository method
      const result = await companiesRepository.getAggregatorCompanyMappings(mock.mockPaginationDto)

      // Assertions
      // Ensure that manager.createQueryBuilder is called with the correct parameters
      expect(companiesRepository.manager.createQueryBuilder).toHaveBeenCalledWith(aggregatorsEntity.Aggregators, 'aggregator')
      // Ensure that the result matches the expected paginated company data and associated aggregator companies
      expect(result).toEqual(mock.getAggregatorCompanyMappingResponse)
    })
  })

  // Test suite for updateAggregatorCompanyMappings method
  describe('updateAggregatorCompanyMappings', () => {
    // Test case: should update mappings between aggregator companies and companies
    it('should update mappings between aggregator companies and companies', async () => {
      // Mock the behavior of this.manager.transaction, this.manager.delete, and this.manager.update methods
      // eslint-disable-next-line
      companiesRepository.manager.transaction = jest.fn().mockImplementation(async (callback) => {
        await callback(companiesRepository.manager)
      })
      companiesRepository.manager.delete = jest.fn().mockResolvedValueOnce({}) // eslint-disable-line
      companiesRepository.manager.update = jest.fn().mockResolvedValueOnce({}) // eslint-disable-line
      // eslint-disable-next-line
      companiesRepository.manager.createQueryBuilder = jest.fn().mockReturnValueOnce({
        update: jest.fn().mockReturnThis(), // eslint-disable-line
        set: jest.fn().mockReturnThis(), // eslint-disable-line
        where: jest.fn().mockReturnThis(), // eslint-disable-line
        execute: jest.fn().mockResolvedValueOnce({}), // eslint-disable-line
      })

      // Call the repository method
      const result = await companiesRepository.updateAggregatorCompanyMappings(mock.updateAggregatorCompanyMappingData)

      // Assertions
      // Ensure that manager.transaction is called
      expect(companiesRepository.manager.transaction).toHaveBeenCalled()
      expect(companiesRepository.manager.update).toHaveBeenCalledWith(entity.AggregatorCompanies, { id: In([1]) }, { is_new: false })
      expect(companiesRepository.manager.update).toHaveBeenCalledWith(entity.Companies, { id: In([1]) }, { is_new: false })
      // Ensure that the result is an empty object
      expect(result).toEqual({})
    })
  })

  // Test suite for importAggregatorsCompanies method
  describe('importAggregatorsCompanies', () => {
    // Test case: should import aggregator companies
    it('should import aggregator companies', async () => {
      // Mock the behavior of this.manager.transaction and this.findOne methods
      // eslint-disable-next-line
      companiesRepository.manager.transaction = jest.fn().mockImplementation(async (callback) => {
        await callback(companiesRepository.manager)
      })

      companiesRepository.manager.find = jest.fn().mockResolvedValueOnce([mock.aggregatorCompany]) // eslint-disable-line
      companiesRepository.manager.save = jest.fn().mockResolvedValueOnce([mock.dbCompany]) // eslint-disable-line
      companiesRepository.manager.update = jest.fn().mockResolvedValueOnce({}) // eslint-disable-line

      // Call the repository method
      const result = await companiesRepository.importAggregatorsCompanies(mock.importAggregatorCompaniesData)

      // Assertions
      // Ensure that manager.transaction is called
      expect(companiesRepository.manager.transaction).toHaveBeenCalled()
      // Ensure that manager.find and manager.save are called with the correct parameters
      expect(companiesRepository.manager.find).toHaveBeenCalledWith(entity.AggregatorCompanies, {
        where: { status: softDeleteStatus.Active, aggregator_id: 1 },
        relations: ['aggregator_company_mappings']
      })
      // Ensure that the result is an empty object
      expect(result).toEqual({})
    })
  })

  // Test suite for deleteAggregatorCompany method
  describe('deleteAggregatorCompany', () => {
    // Test case: should soft delete an aggregator company and its associated companies
    it('should soft delete an aggregator company and its associated companies', async () => {
      // Mock the behavior of this.manager.transaction, this.manager.save, and this.manager.delete methods
      // eslint-disable-next-line
      companiesRepository.manager.transaction = jest.fn().mockImplementation(async (callback) => {
        await callback(companiesRepository.manager)
      })
      companiesRepository.manager.save = jest.fn().mockResolvedValueOnce({}) // eslint-disable-line
      companiesRepository.manager.delete = jest.fn().mockResolvedValueOnce({}) // eslint-disable-line

      // Mock the behavior of this.manager.createQueryBuilder().innerJoin().where().getMany() method
      const mockQueryBuilder = {
        innerJoin: jest.fn().mockReturnThis(), // eslint-disable-line
        where: jest.fn().mockReturnThis(), // eslint-disable-line
        getMany: jest.fn().mockResolvedValueOnce([{ id: 1 }, { id: 2 }]), // eslint-disable-line
      }
      companiesRepository.manager.createQueryBuilder = jest.fn().mockReturnValueOnce(mockQueryBuilder) // eslint-disable-line

      // Call the repository method
      const result = await companiesRepository.deleteAggregatorCompany(mock.aggregatorCompany)

      // Assertions
      // Ensure that manager.transaction is called
      expect(companiesRepository.manager.transaction).toHaveBeenCalled()
      // Ensure that manager.save and manager.delete are called with the correct parameters
      expect(companiesRepository.manager.save).toHaveBeenCalledWith(entity.AggregatorCompanies, mock.aggregatorCompany)
      expect(companiesRepository.manager.delete).toHaveBeenCalledWith(entity.Companies, [1, 2]) // Ensure associated company IDs are passed for deletion
      // Ensure that createQueryBuilder is called with the correct parameters
      expect(companiesRepository.manager.createQueryBuilder).toHaveBeenCalledWith(entity.Companies, 'company')
      expect(mockQueryBuilder.innerJoin).toHaveBeenCalledWith('company.aggregator_company_mappings', 'acm', 'acm.company_id = company.id')
      expect(mockQueryBuilder.where).toHaveBeenCalledWith('acm.aggregator_company_id = :aggregatorCompanyId', {
        aggregatorCompanyId: mock.aggregatorCompany.id
      })
      // Ensure that the result is an empty object
      expect(result).toEqual({})
    })
  })

  // Test suite for addCompanyIncentive method
  describe('addCompanyIncentive', () => {
    it('should add a new company incentive with valid data', async () => {
      companiesRepository.manager.create = jest.fn().mockResolvedValueOnce({}) // eslint-disable-line
      companiesRepository.manager.save = jest.fn().mockResolvedValueOnce(mock.companyIncentive) // eslint-disable-line

      // Call the repository method
      const result = await companiesRepository.addCompanyIncentive(mock.companyIncentiveDto)

      // Assertions
      expect(result).toEqual(mock.companyIncentive)
    })
  })
})
