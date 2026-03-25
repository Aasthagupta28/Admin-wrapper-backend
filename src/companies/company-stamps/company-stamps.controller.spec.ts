import { Test, TestingModule } from '@nestjs/testing'
import * as mock from '../../utils/mocks/companies.mock'
import { CompanyStampsController } from './company-stamps.controller'
import { CompanyStampsService } from './company-stamps.service'

describe('Controller', () => {
  // Mock implementation of methods in CompaniesService used in the controller
  /* eslint-disable */
  const mockCompanyStampsService = {
    createCompanyStamp: jest.fn().mockResolvedValue(mock.dbCompanyStamp),
    updateCompanyStamp: jest.fn().mockResolvedValue(mock.dbCompanyStamp),
    updateCompanyStampPartially: jest.fn().mockResolvedValue(mock.dbCompanyStamp),
  }

  /* eslint-disable */
  let companyStampsController: CompanyStampsController
  let companyStampsService: CompanyStampsService

  // Before each test case, set up the testing module with mocked providers
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CompanyStampsController],
      providers: [CompanyStampsService],
    })
      .overrideProvider(CompanyStampsService)
      .useValue(mockCompanyStampsService)
      .compile()

    // Retrieve instances of the controller and the mock service
    companyStampsController = module.get<CompanyStampsController>(CompanyStampsController)
    companyStampsService = module.get<CompanyStampsService>(CompanyStampsService)
  })

  // Test case for createCompanyStamp
  describe('createCompanyStamp', () => {
    it('should create company stamp and return created stamp', async () => {
      // Call the controller method
      const result = await companyStampsController.createCompanyStamp(mock.companyStampDto)

      // Assert that the companiesService.createCompanyStamp method was called with the correct parameters
      expect(companyStampsService.createCompanyStamp).toHaveBeenCalledWith(mock.companyStampDto)

      // Assert the return value
      expect(result).toEqual(mock.dbCompanyStamp)
    })
  })

  // Test case for updateCompanyStamp
  describe('updateCompanyStamp', () => {
    it('should update company stamp and return updated stamp', async () => {
      // Mock parameters
      const companyStampId = 1

      // Call the controller method
      const result = await companyStampsController.updateCompanyStamp(companyStampId, mock.companyStampDto)

      // Assert that the companiesService.updateCompanyStamp method was called with the correct parameters
      expect(companyStampsService.updateCompanyStamp).toHaveBeenCalledWith(companyStampId, mock.companyStampDto)

      // Assert the return value
      expect(result).toEqual(mock.dbCompanyStamp)
    })
  })

  // Test case for updateCompanyStampStatus
  describe('updateCompanyStampStatus', () => {
    it('should update company stamp status and return success message', async () => {
      // Mock parameters
      const companyStampId = 1
      const status = 1 // Assuming this is the status value

      // Call the controller method
      const result = await companyStampsController.updateCompanyStampStatus(companyStampId, status)

      // Assert that the companiesService.updateCompanyStampPartially method was called with the correct parameters
      expect(companyStampsService.updateCompanyStampPartially).toHaveBeenCalledWith(companyStampId, { status })

      // Assert the return value
      expect(result).toEqual(mock.dbCompanyStamp)
    })
  })
})
