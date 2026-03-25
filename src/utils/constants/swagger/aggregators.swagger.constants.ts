import { ApiOperationOptions } from '@nestjs/swagger'

export const AGGREGATORS_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  GET_ALL_AGGREGATORS: {
    summary: 'Retrieves Aggregator Id, Name and Status',
    description: `This endpoint allows fetching all aggregators id, name, and status.
        Upon successful retrieval, a status code of 200 (OK) is returned along with the list of aggregators.`
  },

  CREATE_AGGREGATOR: {
    summary: 'Create Aggregator',
    description: `This endpoint facilitates the creation of a new aggregator. 
        It allows users to provide the necessary information for adding a new aggregator. 
        The details of the aggregator are provided in the request body as a JSON structure conforming to the AggregatorDto schema. 
        If an aggregator with the same name already exists, a status code of 409 (Conflict) is returned along with an appropriate message. 
        Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the aggregator.`
  },

  UPDATE_AGGREGATOR: {
    summary: 'Update Aggregator',
    description: `This endpoint enables the update of an existing aggregator. 
        It allows users to modify the details of an aggregator identified by its unique ID. 
        The aggregator ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the AggregatorDto schema. 
        If an aggregator with the provided ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
        If the update conflicts with an existing aggregator name, a status code of 409 (Conflict) is returned along with an appropriate message. 
        Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the aggregator.`
  },

  UPDATE_AGGREGATOR_STATUS: {
    summary: 'Update Aggregator Status',
    description: `This endpoint updates the status of a specific aggregator identified by its unique ID. 
        The aggregator ID and the new status are provided as path parameters. 
        If the requested aggregator ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
        Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the aggregator status.`
  },

  DELETE_AGGREGATOR: {
    summary: 'Delete Aggregator',
    description: `This endpoint deletes a specific aggregator identified by its unique ID. 
        The aggregator ID is provided as a path parameter. 
        If the requested aggregator ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
        Upon successful delete, a status code of 200 (OK) is returned along with a message confirming the successful delete of the aggregator.`
  },

  GET_AGGREGATOR_BY_ID: {
    summary: 'Retrieves Aggregator by Aggregator Id',
    description: `This endpoint allows fetching aggregator info by aggregator_id.
        Upon successful retrieval, a status code of 200 (OK) is returned along with the aggregator info.`
  },

  GET_ALL_AGGREGATOR_CREDENTIALS: {
    summary: 'Retrieves Aggregator Credential details',
    description: `This endpoint allows fetching all aggregators credentials with pagination and filter support.
        Upon successful retrieval, a status code of 200 (OK) is returned along with the list of aggregators credentials.`
  },

  CREATE_AGGREGATOR_CREDENTIAL: {
    summary: 'Create Aggregator',
    description: `This endpoint facilitates the creation of a new aggregator credentials. 
        It allows users to provide the necessary information for adding a new aggregator credentials. 
        The details of the aggregator credentials are provided in the request body as a JSON structure conforming to the dto schema. 
        If an aggregator credentials with the same enviorment name already exists, a status code of 409 (Conflict) is returned along with an appropriate message. 
        Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the aggregator credentials.`
  },

  UPDATE_AGGREGATOR_CREDENTIAL: {
    summary: 'Update Aggregator credentials',
    description: `This endpoint enables the update of an existing aggregator credentials. 
        It allows users to modify the details of an aggregator  credentials identified by its unique ID. 
        The aggregator  credentials ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the AggregatorDto schema. 
        If an aggregator credentials with the provided ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
        If the update conflicts with an existing aggregator credentials enviorment name, a status code of 409 (Conflict) is returned along with an appropriate message. 
        Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the aggregator credentials.`
  },
  GET_AGGREGATOR_CREDENTIAL_BY_ID: {
    summary: 'Retrieves Aggregator credentials by Id',
    description: `This endpoint allows fetching aggregator credentials info by aggregator_id.
        Upon successful retrieval, a status code of 200 (OK) is returned along with the aggregator credentials info.`
  },
  DELETE_AGGREGATOR_CREDENTIAL: {
    summary: 'Delete Aggregator credentials',
    description: `This endpoint deletes a specific aggregator credentials identified by its unique ID. 
        The aggregator credentials ID is provided as a path parameter. 
        If the requested aggregator credentials ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
        Upon successful delete, a status code of 200 (OK) is returned along with a message confirming the successful delete of the aggregator credentials.`
  }
}
