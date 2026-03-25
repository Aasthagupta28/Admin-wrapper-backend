import { ApiOperationOptions } from '@nestjs/swagger'

export const ACCOMMODATIONS_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  IMPORT_AGGREGATOR_ACCOMMODATIONS: {
    summary: 'Import Aggregator Accommodations to Our Accommodations',
    description: `This endpoint allows importing aggregator accommodations to Our accommodations.
Upon successful retrieval, a status code of 200 (OK) is returned.`
  },

  GET_AGGREGATOR_ACCOMMODATIONS: {
    summary: 'Get Aggregator Accommodations',
    description: 'Fetch accommodations for a specific aggregator by ID. Upon successful retrieval, a status code of 200 (OK) is returned.'
  },
  GET_AGGREGATOR_ACCOMMODATIONS_MAPPING: {
    summary: 'Get Aggregator Accommodation Mappings',
    description: 'Retrieve all mapping accommodations for an aggregator. Upon successful retrieval, a status code of 200 (OK) is returned.'
  },
  UPDATE_AGGREGATOR_ACCOMMODATIONS_MAPPING: {
    summary: 'Update Aggregator Accommodations Mappings',
    description: 'Update accommodations mapping for an aggregator. Upon successful retrieval, a status code of 200 (OK) is returned.'
  },
  GET_ALL_ACCOMMODATION_WITH_FILTER_AND_PAGINATION: {
    summary: 'Retrieves accommodations data with pagination and filter support',
    description: `This endpoint allows fetching all accommodations data with pagination and filter support.
        Upon successful retrieval, a status code of 200 (OK) is returned along with the list of accommodations with pagination and filter support.`
  },
  GET_ACCOMMODATION_DETAILS: {
    summary: 'Retrieves accommodation details',
    description: 'Endpoint for retrieving detailed information about a specific accommodation by ID.'
  },
  UPDATE_ACCOMMODATION: {
    summary: 'Update accommodation',
    description: 'Endpoint for updating a specific accommodation by ID.'
  },
  CREATE_AUTO_DESCRIPTION: {
    summary: 'Create Auto Description Record',
    description: `
      This endpoint allows users to create basic information for an auto description. 
      It also ensures that no auto description with the same code already exists in the database. 
      Upon successful creation, a status code of 201 (Created) is returned, indicating that the auto description information has been successfully added.
    `
  },
  UPDATE_AUTO_DESCRIPTION: {
    summary: 'Update Auto Description',
    description: `
      This endpoint facilitates the update of an existing auto description. 
  
      Upon successful update, a status code of 200 (OK) is returned along with a confirmation message indicating that the auto description has been successfully updated.
    `
  },
  GET_AUTO_DESCRIPTION_BY_ID: {
    summary: 'Retrieve Auto Description by ID',
    description: `
      This endpoint allows users to fetch an auto description from the database using its ID. The ID must be provided as a path parameter.
    `
  },
  GET_ALL_AUTO_DESCRIPTIONS_WITH_PAGINATION_AND_FILTER: {
    summary: 'Fetch All Auto Descriptions with Pagination and Filtering',
    description: `
      This endpoint retrieves all existing auto descriptions, with support for pagination and filtering. 
      Users can specify pagination parameters such as the page number and page size, as well as apply filters to narrow down the results. 
      Upon successful fetching, a status code of 200 (OK) is returned, along with a message confirming that the auto descriptions have been successfully retrieved.
    `
  },
  UPDATE_ACCOMMODATION_FACILITY_MAPPINGS: {
    summary: 'Update Accommodation Facility Mappings',
    description: `
      This method replaces the existing facility mappings by deleting all current mappings and saving the new facility IDs for the given accommodation ID.
  
      Upon successful update, a status code of 200 (OK) is returned, along with a message confirming that the accommodation facility mapping has been successfully updated.
    `
  },
  UPDATE_PASSENGER_TYPE_FACILITY_MAPPINGS: {
    summary: 'Update Passenger Type Facility Mappings',
    description: `
      This method replaces the existing facility mappings by deleting all current mappings and saving the new facility IDs for the given passenger type ID.
  
      Upon successful update, a status code of 200 (OK) is returned, along with a message confirming that the passenger type facility mapping has been successfully updated.
    `
  },
  CREATE_PARENT_GROUP: {
    summary: 'Create Parent Group Record',
    description: `
      This endpoint allows users to create basic information for a parent group. 
      It also ensures that no parent group with the same code already exists in the database. 
      Upon successful creation, a status code of 201 (Created) is returned, indicating that the parent group information has been successfully added.
    `
  },
  UPDATE_PARENT_GROUP: {
    summary: 'Update Parent Group',
    description: `
      This endpoint facilitates the update of an existing parent group. 
  
      Upon successful update, a status code of 200 (OK) is returned, along with a confirmation message indicating that the parent group has been successfully updated.
    `
  },
  GET_PARENT_GROUP_BY_ID: {
    summary: 'Retrieve Parent Group by ID',
    description: `
      This endpoint allows users to fetch a parent group from the database using its ID. The ID must be provided as a path parameter.
    `
  },
  GET_ALL_PARENT_GROUPS_WITH_PAGINATION: {
    summary: 'Fetch All Parent Groups with Pagination',
    description: `
      This endpoint retrieves all existing parent groups, supporting pagination. 
      Users can specify pagination parameters such as page number and size. 
      Upon successful fetching, a status code of 200 (OK) is returned, along with a message confirming that the parent groups have been successfully retrieved.
    `
  },
  REORDER_PARENT_GROUP: {
    summary: 'Re-order Parent Groups',
    description: `
      This endpoint allows users to re-order the parent groups. 
  
      After a successful update, a status code of 200 (OK) is returned, indicating that the re-ordering has been successfully completed.
    `
  },
  CREATE_GROUP_KEYWORD_DEFINITION: {
    summary: 'Create Group Keyword Definition Record',
    description: `
      This endpoint allows users to create basic information for a Group Keyword Definition. 
      It also ensures that no Group Keyword Definition with the same code already exists in the database. 
      Upon successful creation, a status code of 201 (Created) is returned, indicating that the Group Keyword Definition information has been successfully added.
    `
  },
  UPDATE_GROUP_KEYWORD_DEFINITION: {
    summary: 'Update Group Keyword Definition',
    description: `
      This endpoint facilitates the update of an existing Group Keyword Definition. 
  
      Upon successful update, a status code of 200 (OK) is returned, along with a confirmation message indicating that the Group Keyword Definition has been successfully updated.
    `
  },
  GET_GROUP_KEYWORD_DEFINITION_BY_GROUP_ID: {
    summary: 'Retrieve Group Keyword Definition by Group ID',
    description: `
      This endpoint allows users to fetch a Group Keyword Definition from the database using its Group ID. The ID must be provided as a path parameter.
    `
  },
  GET_ALL_GROUP_KEYWORD_DEFINITIONS_WITH_PAGINATION: {
    summary: 'Fetch All Group Keyword Definitions with Pagination',
    description: `
      This endpoint retrieves all existing Group Keyword Definitions, supporting pagination. 
      Users can specify pagination parameters such as page number and page size. 
      Upon successful fetching, a status code of 200 (OK) is returned, along with a message confirming that the Group Keyword Definitions have been successfully retrieved.
    `
  },
  CREATE_GROUP: {
    summary: 'Create Group Record',
    description: `
      This endpoint allows users to create basic information for a group. 
      It also ensures that no group with the same code already exists in the database. 
      Upon successful creation, a status code of 201 (Created) is returned, indicating that the group information has been successfully added.
    `
  },
  UPDATE_GROUP: {
    summary: 'Update Group',
    description: `
      This endpoint facilitates the update of an existing group. 
  
      Upon successful update, a status code of 200 (OK) is returned, along with a confirmation message indicating that the group has been successfully updated.
    `
  },
  GET_GROUP_BY_ID: {
    summary: 'Retrieve Group by ID',
    description: `
      This endpoint allows users to fetch a group from the database using its ID. The ID must be provided as a path parameter.
    `
  },
  GET_ALL_GROUPS_WITH_PAGINATION: {
    summary: 'Fetch All Groups with Pagination',
    description: `
      This endpoint retrieves all existing groups, supporting pagination. 
      Users can specify pagination parameters such as page number and page size. 
      Upon successful fetching, a status code of 200 (OK) is returned, along with a message confirming that the groups have been successfully retrieved.
    `
  },
  REORDER_GROUP: {
    summary: 'Re-order Groups',
    description: `
      This endpoint allows users to re-order the groups. 
  
      After a successful update, a status code of 200 (OK) is returned, indicating that the re-ordering has been successfully completed.
    `
  },
  ADD_OR_DELETE_AGGREGATOR_GROUP_WEBSITE_MAPPING: {
    summary: 'Add or Delete Group Website Mapping',
    description: `
      This endpoint allows users to add or delete a group website mapping.
      - If a mapping is added, a status code of 200 (Created) is returned, along with a confirmation message.
      - If a mapping is deleted, a status code of 200 (Deleted) is returned, along with a message confirming the successful deletion.
      `
  },
  CREATE_AGE: {
    summary: 'Create Age Record',
    description: `
      This endpoint facilitates the creation of a new Age record. 

      It allows users to provide the necessary information for adding a new Age. 
      The details of the Age are provided in the request body as a JSON structure conforming to the createAgesDto schema. 
      Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the Age.
      `
  },
  UPDATE_AGE: {
    summary: 'Update Age Record',
    description: `
      This endpoint facilitates the update of an existing Age record. 

      Upon successful update, a status code of 200 (Updated) is returned along with a message confirming the successful update of the age.
      `
  },
  UPDATE_AGES_BY_VESSEL: {
    summary: 'Update Ages by Vessel',
    description: `
      This endpoint updates bulk age records by vessel and company ID, create/update the records.
  
      On success, a status code of 200 (OK) is returned with a confirmation message.
    `
  },
  GET_ALL_AGES_WITH_PAGINATION_AND_FILTERS: {
    summary: 'Fetch all Ages Record',
    description: `
      This endpoint facilitates the fetching of all existing Ages records. 

      Upon successful fetching, a status code of 200 (OK) is returned along with a message confirming the successful fetching of all Ages Records.
    `
  },
  GET_ALL_AGES_BY_VESSEL_ID: {
    summary: 'Get all ages by vessel ID',
    description: `
      This endpoint facilitates the fetching of all existing Ages records filtered by vessel id. 

      Upon successful fetching, a status code of 200 (OK) is returned along with a message confirming the successful fetching of all Ages Records.
    `
  }
}
