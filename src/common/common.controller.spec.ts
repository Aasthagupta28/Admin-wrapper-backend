import { Test, TestingModule } from '@nestjs/testing'
import { CommonController } from './common.controller'
import { CommonService } from './common.service'
import { mockCommonDeleteResponse, mockDeleteEntityDto } from '../utils/mocks/common.mock'

describe('CommonController', () => {
  // Mock implementation of methods in CommonService used in the controller
  const mockCommonService = {
    softDeleteEntity: jest.fn().mockResolvedValue(mockCommonDeleteResponse), // eslint-disable-line
    hardDeleteEntity: jest.fn().mockResolvedValue(mockCommonDeleteResponse), // eslint-disable-line
  }

  let controller: CommonController // Controller instance to be tested
  let commonService: CommonService // Mocked CommonService instance

  // Before each test case, set up the testing module with mocked providers
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommonController],
      providers: [CommonService]
    })
      .overrideProvider(CommonService) // Override the provider for CommonService
      .useValue(mockCommonService) // Provide the mock value
      .compile()

    // Retrieve instances of the controller and the mock service
    controller = module.get<CommonController>(CommonController)
    commonService = module.get<CommonService>(CommonService)
  })

  // Test case for softDeleteEntity
  describe('softDeleteEntity', () => {
    it('should perform a soft delete and return success message', async () => {
      // Call the softDeleteEntity method
      const result = await controller.softDeleteEntity(mockDeleteEntityDto)

      // Assert that commonService.softDeleteEntity was called with the correct argument
      expect(commonService.softDeleteEntity).toHaveBeenCalledWith(mockDeleteEntityDto)

      // Assert the return value
      expect(result).toEqual(mockCommonDeleteResponse)
    })
  })

  // Test case for hardDeleteEntity
  describe('hardDeleteEntity', () => {
    it('should perform a hard delete and return success message', async () => {
      // Call the hardDeleteEntity method
      const result = await controller.hardDeleteEntity(mockDeleteEntityDto)

      // Assert that commonService.hardDeleteEntity was called with the correct argument
      expect(commonService.hardDeleteEntity).toHaveBeenCalledWith(mockDeleteEntityDto)

      // Assert the return value
      expect(result).toEqual(mockCommonDeleteResponse)
    })
  })
})
