import { ApiOperationOptions } from '@nestjs/swagger'

export const PASSENGER_TYPES_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  CREATE_PASSENGER_TYPES: {
    summary: 'Create Passenger Type',
    description: `    This endpoint PassengerTypes the creation of a new Passenger Type. 
      It allows users to provide the necessary information for adding a new Passenger Type. 
      The details of the Passenger Type are provided in the request body as a JSON structure conforming to the CreateFPassengerTypesDto schema. 
      Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the Passenger Type.`
  },

  UPDATE_PASSENGER_TYPES: {
    summary: 'Update Passenger Type',
    description: `This endpoint PassengerType the update of an existing Passenger Type. 
      Upon successful update, a status code of 200 (Updated) is returned along with a message confirming the successful update of the Passenger Type.`
  },

  GET_ALL_PASSENGER_TYPES: {
    summary: 'Fetch all Passenger Type',
    description: `This endpoint PassengerType the fetching of all existing Passenger Type. 
    Upon successful fetching, a status code of 200 (OK) is returned along with a message confirming the successful fetching of all Passenger Type.`
  },

  IMPORT_AGGREGATOR_PASSENGER_TYPES: {
    summary: 'Import Aggregator Passenger type to Passenger Type',
    description: `This endpoint allows importing aggregator Passenger type to Passenger Type.
Upon successful retrieval, a status code of 200 (OK) is returned.`
  },

  GET_AGGREGATOR_PASSENGER_TYPES: {
    summary: 'Get Aggregator Passenger Type',
    description: 'Fetch Passenger Type for a specific aggregator by ID. Upon successful retrieval, a status code of 200 (OK) is returned.'
  },
  GET_AGGREGATOR_PASSENGER_TYPES_MAPPING: {
    summary: 'Get Aggregator Passenger Type Mappings',
    description: 'Retrieve all mapping Passenger Type for an aggregator. Upon successful retrieval, a status code of 200 (OK) is returned.'
  },
  UPDATE_AGGREGATOR_PASSENGER_TYPES_MAPPING: {
    summary: 'Update Aggregator Passenger Type Mappings',
    description: 'Update Passenger Type mapping for an aggregator. Upon successful retrieval, a status code of 200 (OK) is returned.'
  }
}
