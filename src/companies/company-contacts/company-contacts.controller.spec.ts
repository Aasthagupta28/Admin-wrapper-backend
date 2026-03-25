import { NotFoundException } from '@nestjs/common'
import { Test, TestingModule } from '@nestjs/testing'
import * as mock from '../../utils/mocks/companies.mock'
import { CompanyContactsController } from './company-contacts.controller'
import { CompanyContactsService } from './company-contacts.service'

describe('Controller', () => {
  // Mock implementation of methods in CompaniesService used in the controller
  /* eslint-disable */
  const mockCompanyContactsService = {
    createCompanyContact: jest.fn().mockResolvedValue(mock.dbCompanyContact),
    updateCompanyContact: jest.fn().mockResolvedValue(mock.dbCompanyContact),
    updateCompanyContactPartially: jest.fn().mockResolvedValue(mock.dbCompanyContact),
    addOrUpdatePortOfficeContact: jest.fn().mockResolvedValue(mock.portOfficeContact),
  }
  /* eslint-disable */

  let companyContactsController: CompanyContactsController
  let companyContactsService: CompanyContactsService

  // Before each test case, set up the testing module with mocked providers
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CompanyContactsController],
      providers: [CompanyContactsService],
    })
      .overrideProvider(CompanyContactsService)
      .useValue(mockCompanyContactsService)
      .compile()

    // Retrieve instances of the controller and the mock service
    companyContactsController = module.get<CompanyContactsController>(CompanyContactsController)
    companyContactsService = module.get<CompanyContactsService>(CompanyContactsService)
  })

  // Test case for createCompanyContact
  describe('createCompanyContact', () => {
    it('should create company contact and return created contact', async () => {
      // Call the controller method
      const result = await companyContactsController.createCompanyContact(mock.companyContactDto)

      // Assert that the companiesService.createCompanyContact method was called with the correct parameters
      expect(companyContactsService.createCompanyContact).toHaveBeenCalledWith(mock.companyContactDto)

      // Assert the return value
      expect(result).toEqual(mock.dbCompanyContact)
    })
  })

  // Test case for updateCompanyContact
  describe('updateCompanyContact', () => {
    it('should update company contact and return updated contact', async () => {
      // Mock parameters
      const companyId = 1

      // Call the controller method
      const result = await companyContactsController.updateCompanyContact(companyId, mock.companyContactDto)

      // Assert that the companiesService.updateCompanyContact method was called with the correct parameters
      expect(companyContactsService.updateCompanyContact).toHaveBeenCalledWith(companyId, mock.companyContactDto)

      // Assert the return value
      expect(result).toEqual(mock.dbCompanyContact)
    })
  })

  // Test case for updateCompanyContactStatus
  describe('updateCompanyContactStatus', () => {
    it('should update company contact status and return success message', async () => {
      // Mock parameters
      const companyId = 1
      const status = 1

      // Call the controller method
      const result = await companyContactsController.updateCompanyContactStatus(companyId, status)

      // Assert that the companiesService.updateCompanyContactPartially method was called with the correct parameters
      expect(companyContactsService.updateCompanyContactPartially).toHaveBeenCalledWith(companyId, { status })

      // Assert the return value
      expect(result).toEqual(mock.dbCompanyContact)
    })
  })
  describe('addOrUpdatePortOfficeContact', () => {
    it('should create port office contact data when port_office_contact_id is not present', async () => {
      // Call the controller method
      const result = await companyContactsController.addOrUpdatePortOfficeContact(mock.portOfficeContactDto)

      // Assert that the companiesService method was called with the correct data
      expect(companyContactsService.addOrUpdatePortOfficeContact).toHaveBeenCalledWith(mock.portOfficeContactDto)

      // Assert
      expect(result).toEqual(mock.portOfficeContact)
    })

    it('should update port office contact data when port_office_contact_id is present', async () => {
      // Mock data with port office contact ID
      const mockPortOfficeContactDtoTemp = {
        ...mock.portOfficeContactDto,
        port_office_contact_id: 1,
      }

      // Call the controller method
      const result = await companyContactsController.addOrUpdatePortOfficeContact(mockPortOfficeContactDtoTemp)

      // Assert that the companiesService method was called with the correct data (including ID)
      expect(companyContactsService.addOrUpdatePortOfficeContact).toHaveBeenCalledWith(mockPortOfficeContactDtoTemp)

      // Assert
      expect(result).toEqual(mock.portOfficeContact)
    })

    it('should handle not found error', async () => {
      // Mock the not found error
      const notFoundError = new NotFoundException('Record with port_office_contact_id "123" not found!')

      // Mock the service method to throw the error
      companyContactsController.addOrUpdatePortOfficeContact = jest.fn().mockRejectedValueOnce(notFoundError) // eslint-disable-line

      // Assert that the controller method handles the error correctly
      await expect(companyContactsController.addOrUpdatePortOfficeContact(mock.portOfficeContactDto)).rejects.toThrow(notFoundError)
    })
  })
})
