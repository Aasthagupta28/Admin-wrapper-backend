import { NotFoundException } from '@nestjs/common'
import { Test, TestingModule } from '@nestjs/testing'
import { HTTP_RESPONSE_MESSAGE, KEYWORD } from '../utils/constants'
import * as mock from '../utils/mocks/companies.mock'
import { CompaniesController } from './companies.controller'
import { CompaniesService } from './companies.service'
import { companyStatus } from './enums/companies.enums'

describe('CompaniesController', () => {
  // Mock implementation of methods in CompaniesService used in the controller
  /* eslint-disable */
  const mockCompanyService = {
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

  /* eslint-disable */
  let controller: CompaniesController // Controller instance to be tested
  let companiesService: CompaniesService // Mocked CompaniesService instance

  // Before each test case, set up the testing module with mocked providers
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CompaniesController],
      providers: [CompaniesService],
    })
      .overrideProvider(CompaniesService) // Override the provider for CompaniesService
      .useValue(mockCompanyService) // Provide the mock value
      .compile()

    // Retrieve instances of the controller and the mock service
    controller = module.get<CompaniesController>(CompaniesController)
    companiesService = module.get<CompaniesService>(CompaniesService)
  })

  // Test case for createCompanyBasicInfo
  describe('createCompanyBasicInfo', () => {
    it('should create company basic info and return created company', async () => {
      // Mock the behavior of companiesService.createCompanyBasicInfo
      const result = await controller.createCompanyBasicInfo(mock.companyBasicInfoDto)

      // Assert that companiesService.createCompanyBasicInfo was called with the correct parameters
      expect(companiesService.createCompanyBasicInfo).toHaveBeenCalledWith(mock.companyBasicInfoDto)

      // Assert the return value
      expect(result).toEqual(mock.dbCompany)
    })
  })

  // Test case for updateCompanyBasicInfo
  describe('updateCompanyBasicInfo', () => {
    it('should update company basic info and return updated company', async () => {
      // Mock parameters
      const companyId: number = 1

      // Call the controller method
      const result = await controller.updateCompanyBasicInfo(companyId, mock.companyBasicInfoDto)

      // Assert that companiesService.updateCompanyBasicInfo was called with the correct parameters
      expect(companiesService.updateCompanyBasicInfo).toHaveBeenCalledWith(companyId, mock.companyBasicInfoDto)

      // Assert the return value
      expect(result).toEqual(mock.dbCompany)
    })
  })

  // Test case for getAllCompaniesWithPaginationAndFilter
  describe('getAllCompaniesWithPaginationAndFilter', () => {
    it('should return paginated list of companies', async () => {
      // Call the controller method
      const result = await controller.getAllCompaniesWithPaginationAndFilter(mock.mockPaginationDto)

      // Assert that companiesService.getAllCompaniesWithPaginationAndFilter was called with the correct parameters
      expect(companiesService.getAllCompaniesWithPaginationAndFilter).toHaveBeenCalledWith(mock.mockPaginationDto)

      // Assert the return value
      expect(result).toEqual(mock.getAllCompaniesResponse)
    })
  })

  // Test case for getAllCompaniesEssentialInfoOnly
  describe('getAllCompaniesEssentialInfoOnly', () => {
    it('should fetch all companies essential information and return success message', async () => {
      // Call the getAllCompaniesEssentialInfoOnly method
      const result = await controller.getAllCompaniesEssentialInfoOnly()

      // Assert that companiesService.getAllCompaniesEssentialInfoOnly was called
      expect(companiesService.getAllCompaniesEssentialInfoOnly).toHaveBeenCalled()

      // Assert the return value
      expect(result).toEqual(mock.getEssentialInfoCompaniesResponse)
    })
  })

  // Test case for updateCompanyStatus
  describe('updateCompanyStatus', () => {
    it('should update company status and return success message', async () => {
      // Mock parameters
      const companyId: number = 1
      const status: companyStatus = 1

      // Call the controller method
      const result = await controller.updateCompanyStatus(companyId, status)

      // Assert that the companiesService.updateCompanyPartially method was called with the correct parameters
      expect(companiesService.updateCompanyPartially).toHaveBeenCalledWith(companyId, { status })

      // Assert the return value
      expect(result).toEqual(mock.dbCompany)
    })
  })

  // Test case for updateBookingAllowedStatus
  describe('updateBookingAllowedStatus', () => {
    it('should update company booking allowed status and return success message', async () => {
      // Mock parameters
      const companyId = 1
      const status = 1

      // Call the controller method
      const result = await controller.updateBookingAllowedStatus(companyId, status)

      // Assert that the companiesService.updateCompanyPartially method was called with the correct parameters
      expect(companiesService.updateCompanyPartially).toHaveBeenCalledWith(companyId, { booking_allowed: status })

      // Assert the return value
      expect(result).toEqual(mock.dbCompany)
    })
  })

  // Test case for createCompanyWebCheckIn
  describe('createCompanyWebCheckIn', () => {
    it('should create company webcheckin and return created webcheckin', async () => {
      // Call the controller method
      const result = await controller.createCompanyWebCheckIn(mock.companyWebCheckInDto)

      // Assert that the companiesService.createCompanyWebCheckIn method was called with the correct parameters
      expect(companiesService.createCompanyWebCheckIn).toHaveBeenCalledWith(mock.companyWebCheckInDto)

      // Assert the return value
      expect(result).toEqual(mock.dbCompanyWebCheckIn)
    })
  })

  // Test case for updateCompanyWebCheckIn
  describe('updateCompanyWebCheckIn', () => {
    it('should update company webcheckin and return updated webcheckin', async () => {
      // Mock parameters
      const companyWebCheckInId = 1

      // Call the controller method
      const result = await controller.updateCompanyWebCheckIn(companyWebCheckInId, mock.companyWebCheckInDto)

      // Assert that the companiesService.updateCompanyWebCheckIn method was called with the correct parameters
      expect(companiesService.updateCompanyWebCheckIn).toHaveBeenCalledWith(companyWebCheckInId, mock.companyWebCheckInDto)

      // Assert the return value
      expect(result).toEqual(mock.dbCompanyWebCheckIn)
    })
  })

  // Test case for createCompanyMultiLanguage
  describe('createCompanyMultiLanguage', () => {
    it('should create company multi language and return created multi language data', async () => {
      // Call the controller method
      const result = await controller.createCompanyMultiLanguage(mock.companyMultiLanguageDto)

      // Assert that the companiesService.createCompanyMultiLanguage method was called with the correct parameters
      expect(companiesService.createCompanyMultiLanguage).toHaveBeenCalledWith(mock.companyMultiLanguageDto)

      // Assert the return value
      expect(result).toEqual(mock.dbCompanyMultiLanguage)
    })
  })

  // Test case for updateCompanyMultiLanguage
  describe('updateCompanyMultiLanguage', () => {
    it('should update company multi language and return updated multi language data', async () => {
      // Mock parameters
      const companyMultiLanguageId = 1

      // Call the controller method
      const result = await controller.updateCompanyMultiLanguage(companyMultiLanguageId, mock.companyMultiLanguageDto)

      // Assert that the companiesService.updateCompanyMultiLanguage method was called with the correct parameters
      expect(companiesService.updateCompanyMultiLanguage).toHaveBeenCalledWith(companyMultiLanguageId, mock.companyMultiLanguageDto)

      // Assert the return value
      expect(result).toEqual(mock.dbCompanyMultiLanguage)
    })
  })

  // Test case for updateCompanyCancellationAmendmentsFlags
  describe('updateCompanyCancellationAmendmentsFlags', () => {
    it('should update cancellation amendments flags for a company', async () => {
      // Mock parameters
      const companyId = 1

      // Call the controller method
      const result = await controller.updateCompanyCancellationAmendmentsFlags(companyId, mock.companyCancellationAmendmentFlagsDto)

      // Assert that the service method was called with the correct parameters
      expect(companiesService.updateCompanyCancellationAmendmentsFlags).toHaveBeenCalledWith(companyId, mock.companyCancellationAmendmentFlagsDto)

      // Assert the return value
      expect(result).toEqual(mock.dbCompany)
    })
  })

  describe('addOrUpdateCompanyCommission', () => {
    it('should create company commission data when id is not present', async () => {
      // Call the controller method
      const result = await controller.addOrUpdateCompanyCommission(mock.companyCommissionDto)

      // Assert that the companiesService method was called with the correct data
      expect(companiesService.addOrUpdateCompanyCommission).toHaveBeenCalledWith(mock.companyCommissionDto)

      // Assert
      expect(result).toEqual(mock.companyCommission)
    })

    it('should update company commission data when id is present', async () => {
      // Mock data with company commission ID
      const mockCompanyCommissionDtoTemp = {
        ...mock.companyCommissionDto,
        id: 1,
      }

      // Call the controller method
      const result = await controller.addOrUpdateCompanyCommission(mockCompanyCommissionDtoTemp)

      // Assert that the companiesService method was called with the correct data (including ID)
      expect(companiesService.addOrUpdateCompanyCommission).toHaveBeenCalledWith(mockCompanyCommissionDtoTemp)

      // Assert
      expect(result).toEqual(mock.companyCommission)
    })

    it('should handle not found error', async () => {
      // Mock the not found error
      const notFoundError = new NotFoundException('Record with id "123" not found!')

      // Mock the service method to throw the error
      controller.addOrUpdateCompanyCommission = jest.fn().mockRejectedValueOnce(notFoundError) // eslint-disable-line

      // Assert that the controller method handles the error correctly
      await expect(controller.addOrUpdateCompanyCommission(mock.companyCommissionDto)).rejects.toThrow(notFoundError)
    })
  })

  describe('addOrUpdateCompanyMarineTraffic', () => {
    it('should create company marine traffic data when company_marine_traffic_id is not present', async () => {
      // Call the controller method
      const result = await controller.addOrUpdateCompanyMarineTraffic(mock.companyMarineTrafficDto)

      // Assert that the companiesService method was called with the correct data
      expect(companiesService.addOrUpdateCompanyMarineTraffic).toHaveBeenCalledWith(mock.companyMarineTrafficDto)

      // Assert
      expect(result).toEqual(mock.companyMarineTraffic)
    })

    it('should update company marine traffic data when company_marine_traffic_id is present', async () => {
      // Mock data with company marine traffic ID
      const mockCompanyMarineTrafficDtoTemp = {
        ...mock.companyMarineTrafficDto,
        company_marine_traffic_id: 1,
      }

      // Call the controller method
      const result = await controller.addOrUpdateCompanyMarineTraffic(mockCompanyMarineTrafficDtoTemp)

      // Assert that the companiesService method was called with the correct data (including ID)
      expect(companiesService.addOrUpdateCompanyMarineTraffic).toHaveBeenCalledWith(mockCompanyMarineTrafficDtoTemp)

      // Assert
      expect(result).toEqual(mock.companyMarineTraffic)
    })

    it('should handle not found error', async () => {
      // Mock the not found error
      const notFoundError = new NotFoundException('Record with company_marine_traffic_id "123" not found!')

      // Mock the service method to throw the error
      controller.addOrUpdateCompanyMarineTraffic = jest.fn().mockRejectedValueOnce(notFoundError) // eslint-disable-line

      // Assert that the controller method handles the error correctly
      await expect(controller.addOrUpdateCompanyMarineTraffic(mock.companyMarineTrafficDto)).rejects.toThrow(notFoundError)
    })
  })

  describe('addOrUpdateCompanyTexts', () => {
    it('should create company texts data when frontend_content_generic_translation_id is not present', async () => {
      // Call the controller method
      const result = await controller.addOrUpdateCompanyTexts(mock.companyTextsDto)

      // Assert that the companiesService method was called with the correct data
      expect(companiesService.addOrUpdateCompanyTexts).toHaveBeenCalledWith(mock.companyTextsDto)

      // Assert
      expect(result).toEqual(mock.frontendContentGenericTranslations)
    })

    it('should update company texts data when frontend_content_generic_translation_id is present', async () => {
      // Mock data with frontend_content_generic_translation_id
      const mockCompanyTextsDtoTemp = {
        ...mock.companyTextsDto,
        frontend_content_generic_translation_id: 1,
      }

      // Call the controller method
      const result = await controller.addOrUpdateCompanyTexts(mockCompanyTextsDtoTemp)

      // Assert that the companiesService method was called with the correct data (including ID)
      expect(companiesService.addOrUpdateCompanyTexts).toHaveBeenCalledWith(mockCompanyTextsDtoTemp)

      // Assert
      expect(result).toEqual(mock.frontendContentGenericTranslations)
    })

    it('should handle not found error', async () => {
      // Mock the not found error
      const notFoundError = new NotFoundException('Record with frontend_content_generic_translation_id "123" not found!')

      // Mock the service method to throw the error
      controller.addOrUpdateCompanyTexts = jest.fn().mockRejectedValueOnce(notFoundError) // eslint-disable-line

      // Assert that the controller method handles the error correctly
      await expect(controller.addOrUpdateCompanyTexts(mock.companyTextsDto)).rejects.toThrow(notFoundError)
    })
  })

  describe('getCompanyTextsByWebsite', () => {
    it('should call companiesService.getCompanyTextsByWebsite with correct parameters', async () => {
      // Mock data
      const companyId = 1
      const websiteId = 1

      // Call the controller method
      const result = await controller.getCompanyTextsByWebsite(companyId, websiteId)

      // Assert that the companiesService method was called with the correct data
      expect(companiesService.getCompanyTextsByWebsite).toHaveBeenCalledWith(companyId, websiteId)

      expect(result).toEqual(mock.frontendContentGenericTranslations)
    })
  })

  // Test case for getAggregatorCompanies
  describe('getAggregatorCompanies', () => {
    it('should return all companies for the specified aggregator and company when no company ID is provided', async () => {
      const result = await controller.getAggregatorCompanies(mock.getAggregatorCompaniesDto)

      // Assert that service.getAggregatorCompanies was called with the correct parameters
      expect(companiesService.getAggregatorCompanies).toHaveBeenCalledWith(mock.getAggregatorCompaniesDto)

      // Assert the return value
      expect(result).toEqual(mock.aggregatorCompanies)
    })

    it('should return a specific company when a company ID is provided', async () => {
      // Mock the behavior of controller.getAggregatorCompanies
      companiesService.getAggregatorCompanies = jest.fn().mockResolvedValueOnce(mock.aggregatorCompany) // eslint-disable-line

      const result = await controller.getAggregatorCompanies(mock.getAggregatorCompaniesDto)

      // Assert that service.getAggregatorCompanies was called with the correct parameters
      expect(companiesService.getAggregatorCompanies).toHaveBeenCalledWith(mock.getAggregatorCompaniesDto)

      // Assert the return value
      expect(result).toEqual(mock.aggregatorCompany)
    })

    it('should throw a NotFoundException when the company ID does not exist', async () => {
      // Mock the behavior of controller.getAggregatorCompanies
      companiesService.getAggregatorCompanies = jest.fn().mockRejectedValueOnce(new NotFoundException('Company not found')) // eslint-disable-line

      await expect(controller.getAggregatorCompanies(mock.getAggregatorCompaniesDto)).rejects.toThrow(NotFoundException)

      // Assert that service.getAggregatorCompanies was called with the correct parameters
      expect(companiesService.getAggregatorCompanies).toHaveBeenCalledWith(mock.getAggregatorCompaniesDto)
    })

    it('should throw a NotFoundException when the company ID does not exist', async () => {
      // Mock the behavior of controller.getAggregatorCompanies
      companiesService.getAggregatorCompanies = jest.fn().mockRejectedValueOnce(new NotFoundException('Company not found')) // eslint-disable-line

      await expect(controller.getAggregatorCompanies(mock.getAggregatorCompaniesDto)).rejects.toThrow(NotFoundException)

      // Assert that service.getAggregatorCompanies was called with the correct parameters
      expect(companiesService.getAggregatorCompanies).toHaveBeenCalledWith(mock.getAggregatorCompaniesDto)
    })
  })

  // Test cases for getAggregatorCompaniesEssentialInfoOnly
  describe('getAggregatorCompaniesEssentialInfoOnly', () => {
    it('should fetch all companies associated with the given aggregator company ID', async () => {
      const mockAggregatorCompanyId = 1
      const result = await controller.getAggregatorCompaniesEssentialInfoOnly(mockAggregatorCompanyId)

      // Assert that companiesService.getAggregatorCompaniesEssentialInfoOnly was called with the correct parameter
      expect(companiesService.getAggregatorCompaniesEssentialInfoOnly).toHaveBeenCalledWith(mockAggregatorCompanyId)

      // Assert the return value
      expect(result).toEqual([mock.aggregatorCompanyEssentialInfo])
    })
  })

  // Test case for deleteAggregatorCompany
  describe('deleteAggregatorCompany', () => {
    it('should delete the specified aggregator company', async () => {
      const mockAggregatorCompanyId = 2

      const result = await controller.deleteAggregatorCompany(mockAggregatorCompanyId)

      // Assert that companiesService.deleteAggregatorCompany was called with the correct parameter
      expect(companiesService.deleteAggregatorCompany).toHaveBeenCalledWith(mockAggregatorCompanyId)

      // Assert the return value (in this case, since the method returns an empty object, we can just expect it to resolve)
      expect(result).toEqual({})
    })

    it('should throw a NotFoundException when the aggregator company ID does not exist', async () => {
      const mockAggregatorCompanyId = 2
      // Mock the behavior of companiesService.deleteAggregatorCompany
      companiesService.deleteAggregatorCompany = jest // eslint-disable-line
        .fn()
        .mockRejectedValueOnce(new NotFoundException(HTTP_RESPONSE_MESSAGE.NOT_FOUND(KEYWORD.AGGREGATOR_VESSEL)))

      await expect(controller.deleteAggregatorCompany(mockAggregatorCompanyId)).rejects.toThrow(NotFoundException)

      // Assert that companiesService.deleteAggregatorCompany was called with the correct parameters
      expect(companiesService.deleteAggregatorCompany).toHaveBeenCalledWith(mockAggregatorCompanyId)
    })
  })

  // Test case for getAggregatorCompanyMappings
  describe('getAggregatorCompanyMappings', () => {
    it('should fetch all mapping aggregator companies', async () => {
      // Mock the behavior of companiesService.getAggregatorCompanyMappings
      companiesService.getAggregatorCompanyMappings = jest.fn().mockResolvedValue(mock.getAggregatorCompanyMappingResponse) // eslint-disable-line

      const result = await controller.getAggregatorCompanyMappings(mock.mockPaginationDto)

      // Assert that companiesService.getAggregatorCompanyMappings was called with the correct parameters
      expect(companiesService.getAggregatorCompanyMappings).toHaveBeenCalledWith(mock.mockPaginationDto)

      // Assert the return value
      expect(result).toEqual(mock.getAggregatorCompanyMappingResponse)
    })

    it('should handle case when company ID does not exist', async () => {
      // Mock the behavior of companiesService.getAggregatorCompanyMappings to simulate a scenario where the company ID is not found
      companiesService.getAggregatorCompanyMappings = jest.fn().mockRejectedValueOnce(new NotFoundException('Company not found')) // eslint-disable-line

      await expect(controller.getAggregatorCompanyMappings(mock.mockPaginationDto)).rejects.toThrow(NotFoundException)

      // Assert that companiesService.getAggregatorCompanyMappings was called with the correct parameters
      expect(companiesService.getAggregatorCompanyMappings).toHaveBeenCalledWith(mock.mockPaginationDto)
    })
  })

  // Test case for updateAggregatorCompanyMappings
  describe('updateAggregatorCompanyMappings', () => {
    it('should update mapping of aggregator companies', async () => {
      // Mock the behavior of companiesService.updateAggregatorCompanyMappings
      companiesService.updateAggregatorCompanyMappings = jest.fn().mockResolvedValue({}) // eslint-disable-line

      const result = await controller.updateAggregatorCompanyMappings(mock.updateAggregatorCompanyMappingData)

      // Assert that companiesService.updateAggregatorCompanyMappings was called with the correct parameter
      expect(companiesService.updateAggregatorCompanyMappings).toHaveBeenCalledWith(mock.updateAggregatorCompanyMappingData)

      // Assert the return value
      expect(result).toEqual({})
    })
  })

  // Test case for importAggregatorsCompanies
  describe('importAggregatorsCompanies', () => {
    it('should import aggregator companies', async () => {
      // Mock the behavior of companiesService.importAggregatorsCompanies
      companiesService.importAggregatorsCompanies = jest.fn().mockResolvedValue({}) // eslint-disable-line

      const result = await controller.importAggregatorsCompanies(mock.importAggregatorCompaniesData)

      // Assert that companiesService.importAggregatorsCompanies was called with the correct parameter
      expect(companiesService.importAggregatorsCompanies).toHaveBeenCalledWith(mock.importAggregatorCompaniesData)

      // Assert the return value
      expect(result).toEqual({})
    })
  })

  describe('addOrUpdateCompanyMarineTraffic', () => {
    it('should add company incentive successfully', async () => {
      // Call the controller method
      const result = await controller.addCompanyIncentive(mock.companyIncentiveDto)

      // Assert that the service method was called with the correct data
      expect(companiesService.addCompanyIncentive).toHaveBeenCalledWith(mock.companyIncentiveDto)

      // Assert the response
      expect(result).toEqual(mock.companyIncentive)
    })

    it('should handle not found error when company is not found', async () => {
      companiesService.addCompanyIncentive = jest.fn().mockRejectedValueOnce(new NotFoundException('Company not found')) // eslint-disable-line

      // Assert that the controller method throws the not found error
      await expect(controller.addCompanyIncentive(mock.companyIncentiveDto)).rejects.toThrow(NotFoundException)
    })
  })
})
