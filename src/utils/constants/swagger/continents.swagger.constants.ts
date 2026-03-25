import { ApiOperationOptions } from '@nestjs/swagger'

export const CONTINENTS_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  GET_ALL_CONTINENTS_WITH_PAGINATION: {
    summary: 'Retrieves All Continents With Pagination',
    description: `This endpoint allows fetching all Continents basic info with pagination
    Upon successful retrieval, a status code of 200 (OK) is returned along with the list and count of Continents.`
  },
  CREATE_CONTINENT: {
    summary: 'Create Continent record',
    description: `This endpoint allows users to create Continent. 
    Additionally, it ensures that a Continent with the same name does not already exist in the database. 
    Upon successful creation, a status code of 201 (Created) is returned, indicating that the Continent has been successfully added.`
  },
  UPDATE_CONTINENT: {
    summary: 'Update Continent record',
    description: `This endpoint allows users to update continent record. 
    Additionally, it ensures that a Continent with the same code does not already exist in the database. 
    Furthermore, it validates the existence of the Continent ID to facilitate data updates. 
    Upon successful update, a status code of 200 (Ok) is returned, indicating that the Continent has been successfully updated.`
  },
  GET_CONTINENT_BY_ID: {
    summary: 'Retrieves a Continent by ID',
    description: 'This endpoint allows fetching a Continent from the database by its ID. The id should be provided as a path parameter.'
  }
}
