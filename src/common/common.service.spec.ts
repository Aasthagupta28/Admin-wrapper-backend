import { Test, TestingModule } from '@nestjs/testing'
import { CommonService } from './common.service'
import { DataSource } from 'typeorm'
import { dataSourceMockFactory } from '../utils/mocks/datasource.mock'
import { mockCommonDeleteResponse } from '../utils/mocks/common.mock'
import { BadRequestException, NotFoundException } from '@nestjs/common'
import { softDeleteStatus } from './enums/common.enums'

describe('CommonController', () => {
  // Define variables to hold the instances of CommonRepository and CommonService
  // let commonRepository: CommonRepository
  let commonService: CommonService

  // Set up the testing environment
  beforeEach(async () => {
    // Create a TestingModule with the necessary controllers and providers
    const module: TestingModule = await Test.createTestingModule({
      providers: [CommonService, { provide: DataSource, useFactory: dataSourceMockFactory }]
    }).compile()

    // Get an instance of CommonService from the TestingModule
    commonService = module.get<CommonService>(CommonService)
  })

  describe('softDeleteEntity', () => {
    it('should soft delete an entity successfully', async () => {
      // Retrieve the execute method and define its behavior
      const executeMock = jest.fn().mockResolvedValue(mockCommonDeleteResponse) // eslint-disable-line

      // Configure the mock for createQueryBuilder to return methods correctly
      /* eslint-disable */
      ;(commonService['dataSource'].createQueryBuilder as jest.Mock).mockReturnValue({
        update: jest.fn().mockReturnThis(),
        set: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        execute: executeMock,
      })
      /* eslint-enable */

      // Mocking execute method to return a response
      const softDeleteData = {
        table: 'companies',
        pk_id: 1,
        status: softDeleteStatus.Inactive
      }

      const response = await commonService.softDeleteEntity(softDeleteData)

      expect(response).toEqual(mockCommonDeleteResponse)
    })

    it('should throw NotFoundException if entity to delete is not found', async () => {
      // Configure the mock for createQueryBuilder to return methods correctly
      /* eslint-disable */
      ;(commonService['dataSource'].createQueryBuilder as jest.Mock).mockReturnValue({
        update: jest.fn().mockReturnThis(),
        set: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        execute: jest.fn().mockResolvedValue({ affected: 0 }),
      })
      /* eslint-enable */

      const softDeleteData = {
        table: 'companies',
        status: softDeleteStatus.Inactive,
        pk_id: 1
      }

      await expect(commonService.softDeleteEntity(softDeleteData)).rejects.toThrow(NotFoundException)
    })

    it('should throw BadRequestException for invalid input', async () => {
      const softDeleteData = {
        table: 'invalid_table', // Simulating an invalid table name
        status: softDeleteStatus.Inactive,
        pk_id: 1
      }

      await expect(commonService.softDeleteEntity(softDeleteData)).rejects.toThrow(BadRequestException)
    })
  })

  describe('hardDeleteEntity', () => {
    it('should hard delete an entity successfully', async () => {
      // Retrieve the execute method and define its behavior
      const executeMock = jest.fn().mockResolvedValue(mockCommonDeleteResponse) // eslint-disable-line

      // Configure the mock for createQueryBuilder to return methods correctly
      /* eslint-disable */
      ;(commonService['dataSource'].createQueryBuilder as jest.Mock).mockReturnValue({
        delete: jest.fn().mockReturnThis(),
        from: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        execute: executeMock,
      })
      /* eslint-enable */

      // Mocking execute method to return a response
      const hardDeleteData = {
        table: 'companies',
        pk_id: 1
      }

      const response = await commonService.hardDeleteEntity(hardDeleteData)

      expect(response).toEqual(mockCommonDeleteResponse)
    })

    it('should throw NotFoundException if entity to delete is not found', async () => {
      // Configure the mock for createQueryBuilder to return methods correctly
      /* eslint-disable */
      ;(commonService['dataSource'].createQueryBuilder as jest.Mock).mockReturnValue({
        delete: jest.fn().mockReturnThis(),
        from: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        execute: jest.fn().mockResolvedValue({ affected: 0 }),
      })
      /* eslint-enable */

      const hardDeleteData = {
        table: 'companies',
        pk_id: 1
      }

      await expect(commonService.hardDeleteEntity(hardDeleteData)).rejects.toThrow(NotFoundException)
    })

    it('should throw BadRequestException for invalid input', async () => {
      const hardDeleteData = {
        table: 'invalid_table', // Simulating an invalid table name
        pk_id: 1
      }

      await expect(commonService.hardDeleteEntity(hardDeleteData)).rejects.toThrow(BadRequestException)
    })
  })
})
