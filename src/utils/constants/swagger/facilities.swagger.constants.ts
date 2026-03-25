import { ApiOperationOptions } from '@nestjs/swagger'

export const FACILITIES_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  CREATE_FACILITY: {
    summary: 'Create Facility',
    description: `    This endpoint facilitates the creation of a new facility. 
      It allows users to provide the necessary information for adding a new facility. 
      The details of the facility are provided in the request body as a JSON structure conforming to the CreateFacilitiesDto schema. 
      Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the facility.`
  },

  UPDATE_FACILITY: {
    summary: 'Update Facility',
    description: `This endpoint facilitates the update of an existing facility. 
      Upon successful update, a status code of 200 (Updated) is returned along with a message confirming the successful update of the facility.`
  },

  GET_ALL_FACILITY: {
    summary: 'Fetch all Facilities',
    description: `This endpoint facilitates the fetching of all existing facilities. 
    Upon successful fetching, a status code of 200 (OK) is returned along with a message confirming the successful fetching of all facilities.`
  }
}
