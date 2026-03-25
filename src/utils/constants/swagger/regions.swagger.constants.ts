import { ApiOperationOptions } from '@nestjs/swagger'

export const REGION_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  CREATE_REGION: {
    summary: 'Create Region Basic Info',
    description: `
    This endpoint allows users to create basic information for a region. 
    Additionally, it ensures that a region with the same code does not already exist in the database. 
    Upon successful creation, a status code of 201 (Created) is returned, indicating that the region basic info has been successfully added.
    `
  },
  UPDATE_REGION: {
    summary: 'Update Region Basic Info',
    description: `
    This endpoint allows users to update basic information for a region. 
    Additionally, it ensures that a region with the same code does not already exist in the database. 
    Furthermore, it validates the existence of the region ID to facilitate data updates. 
    Upon successful update, a status code of 200 (Ok) is returned, indicating that the region basic info has been successfully updated.
    `
  },
  GET_ALL_REGIONS_WITH_FILTER_AND_PAGINATION: {
    summary: 'Retrieves Paginated and filtered List Of All Regions',
    description: `
    This endpoint allows fetching all regions from the database with pagination and filter support. 
    The pagination information is provided through the query parameters. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated and filtered list of regions.`
  },
  GET_REGION_BY_ID: {
    summary: 'Retrieves a Region by ID',
    description: `
    This endpoint allows fetching a Region from the database by its ID. The id should be provided as a path parameter.
    `
  }
}
