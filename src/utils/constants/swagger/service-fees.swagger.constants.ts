import { ApiOperationOptions } from '@nestjs/swagger'

export const SERVICE_FEES_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  CREATE_SERVICE_FEE: {
    summary: 'Create Service Fee',
    description: `
      This endpoint facilitates the creation of service fees. 

      It allows users to provide the necessary information for adding a service fee record. 
      The details of the service fee are provided in the request body as a JSON structure. 
      Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the keyword.
      `
  },
  UPDATE_SERVICE_FEE: {
    summary: 'Update Service Fee',
    description: `
      This endpoint facilitates the update of an existing service fee. 

      Upon successful update, a status code of 200 (Updated) is returned along with a message confirming the successful update of the service fee.
      `
  },
  GET_ALL_SERVICE_FEES_WITH_PAGINATION: {
    summary: 'Fetch all Service Fees',
    description: `
      This endpoint facilitates the fetching of all existing service fees. 

      Upon successful fetching, a status code of 200 (OK) is returned along with a message confirming the successful fetching of all service fees.
    `
  }
}
