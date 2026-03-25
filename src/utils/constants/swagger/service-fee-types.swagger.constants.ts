import { ApiOperationOptions } from '@nestjs/swagger'

export const SERVICE_FEE_TYPES_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  CREATE_SERVICE_FEE_TYPE: {
    summary: 'Create Service Fee Type',
    description: `
      This endpoint facilitates the creation of service fee types. 

      It allows users to provide the necessary information for adding a service fee type record. 
      The details of the service fee type are provided in the request body as a JSON structure. 
      Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the keyword.
      `
  },
  UPDATE_SERVICE_FEE_TYPE: {
    summary: 'Update Service Fee Type',
    description: `
      This endpoint facilitates the update of an existing service fee type. 

      Upon successful update, a status code of 200 (Updated) is returned along with a message confirming the successful update of the service fee type.
      `
  },
  GET_ALL_SERVICE_FEE_TYPES_WITH_PAGINATION: {
    summary: 'Fetch all Service Fee Types',
    description: `
      This endpoint facilitates the fetching of all existing service fee types. 

      Upon successful fetching, a status code of 200 (OK) is returned along with a message confirming the successful fetching of all service fee types.
    `
  }
}
