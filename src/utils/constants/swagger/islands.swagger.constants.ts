import { ApiOperationOptions } from '@nestjs/swagger'

export const ISLANDS_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  CREATE_ISLAND: {
    summary: 'Create Island Basic Info',
    description: `
    This endpoint allows users to create basic information for a island. 
    Additionally, it ensures that a island with the same code does not already exist in the database. 
    Upon successful creation, a status code of 201 (Created) is returned, indicating that the island basic info has been successfully added.
    `
  },
  UPDATE_ISLAND: {
    summary: 'Update Island Basic Info',
    description: `
    This endpoint allows users to update basic information for a island. 
    Additionally, it ensures that a island with the same code does not already exist in the database. 
    Furthermore, it validates the existence of the island ID to facilitate data updates. 
    Upon successful update, a status code of 200 (Ok) is returned, indicating that the island basic info has been successfully updated.
    `
  },
  GET_ALL_ISLANDS_WITH_FILTER_AND_PAGINATION: {
    summary: 'Retrieves Paginated and filtered List Of All Islands',
    description: `
    This endpoint allows fetching all islands from the database with pagination and filter support. 
    The pagination information is provided through the query parameters. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated and filtered list of islands.`
  },
  GET_ISLAND_BY_ID: {
    summary: 'Retrieves a Island by ID',
    description: `
    This endpoint allows fetching a Island from the database by its ID. The id should be provided as a path parameter.
    `
  }
}
