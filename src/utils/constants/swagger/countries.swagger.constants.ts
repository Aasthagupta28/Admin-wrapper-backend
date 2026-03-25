import { ApiOperationOptions } from '@nestjs/swagger'

export const COUNTRIES_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  GET_ALL_COUNTRIES_WITH_PAGINATION: {
    summary: 'Retrieves All Countries With Pagination',
    description: `
    This endpoint allows fetching all Countries basic info with pagination
    Upon successful retrieval, a status code of 200 (OK) is returned along with the list and count of Countries.
    `
  },
  CREATE_COUNTRY: {
    summary: 'Create Country record',
    description: `
    This endpoint allows users to create Country. 
    Additionally, it ensures that a Country with the same name does not already exist in the database. 
    Upon successful creation, a status code of 201 (Created) is returned, indicating that the Country has been successfully added.
    `
  },
  UPDATE_COUNTRY: {
    summary: 'Update Country record',
    description: `
    This endpoint allows users to update country record. 
    Additionally, it ensures that a Country with the same code does not already exist in the database. 
    Furthermore, it validates the existence of the Country ID to facilitate data updates. 
    Upon successful update, a status code of 200 (Ok) is returned, indicating that the Country has been successfully updated.
    `
  },
  GET_COUNTRY_BY_ID: {
    summary: 'Retrieves a Country by ID',
    description: `
    This endpoint allows fetching a Country from the database by its ID. The id should be provided as a path parameter.
    `
  }
}
