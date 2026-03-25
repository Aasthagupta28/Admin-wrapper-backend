import { ApiOperationOptions } from '@nestjs/swagger'

export const SERVICE_FEE_PLANS_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  CREATE_SERVICE_FEE_PLAN: {
    summary: 'Create Service Fee Plan',
    description: `
      This endpoint facilitates the creation of service fee plans. 

      It allows users to provide the necessary information for adding a service fee plan record. 
      The details of the service fee plan are provided in the request body as a JSON structure. 
      Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the keyword.
      `
  },
  UPDATE_SERVICE_FEE_PLAN: {
    summary: 'Update Service Fee Plan',
    description: `
      This endpoint facilitates the update of an existing service fee plan. 

      Upon successful update, a status code of 200 (Updated) is returned along with a message confirming the successful update of the service fee plan.
      `
  },
  GET_ALL_SERVICE_FEE_PLANS_WITH_PAGINATION: {
    summary: 'Fetch all Service Fee Plans',
    description: `
      This endpoint facilitates the fetching of all existing service fee plans. 

      Upon successful fetching, a status code of 200 (OK) is returned along with a message confirming the successful fetching of all service fee plans.
    `
  }
}
