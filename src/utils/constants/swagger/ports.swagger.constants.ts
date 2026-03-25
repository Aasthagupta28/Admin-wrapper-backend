import { ApiOperationOptions } from '@nestjs/swagger'

export const PORTS_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  CREATE_PORT_AMENITY: {
    summary: 'Create a New Port Amenity',
    description: `
      This endpoint allows users to create a new port port amenity. 
      It ensures that no port amenity with the same name already exists in the database. 
      On successful creation, it returns a status code of 201 (Created), indicating the port amenity has been added successfully.
    `
  },
  UPDATE_PORT_AMENITY: {
    summary: 'Update Port Amenity Info',
    description: `    This endpoint allows users to update a port amenity.
           Additionally, it ensures that a port amenity with the same name does not already exist in the database.
           Furthermore, it validates the existence of the port amenity ID to facilitate data updates.
           Upon successful update, a status code of 200 (Ok) is returned, indicating that the port amenity basic info has been successfully updated.`
  },
  UPDATE_AGGREGATOR_PORT: {
    summary: 'Update Aggregator Port Info',
    description: `    This endpoint allows users to update a  Aggregator port.
           Additionally, it ensures that a Aggregator port with the same name does not already exist in the database.
           Furthermore, it validates the existence of the Aggregator port ID to facilitate data updates.
           Upon successful update, a status code of 200 (Ok) is returned, indicating that the port amenity basic info has been successfully updated.`
  },
  UPDATE_PORT_POPULARITY_RANK: {
    summary: 'Swap the popularity rank between two ports',
    description: `
    This endpoint allows users to swap the popularity ranks between two specified ports. 
    After a successful update, the server returns a status code of 200 (OK), indicating that the popularity ranks have been successfully swapped.
    `
  },
  GET_ALL_PORT_AMENITY_WITH_PAGINATION: {
    summary: 'Fetch All Port Amenities or One Port Amenity',
    description: `This endpoint retrieves either all port amenities or a specific port amenity identified by its unique ID. 
        If a port amenity ID is provided as a path parameter, the endpoint returns the details of that specific port amenity. 
        If no ID is provided, the endpoint returns details of all port amenities. 
        If the requested port amenity ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
        Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the port amenity(s).`
  },

  CREATE_POINTS_OF_INTEREST_ICON: {
    summary: 'Create New Icons Point Of Interest',
    description: `    This endpoint allows users to create a new Icons Point Of Interest.
        Additionally, it ensures that a Icons Point Of Interest with the same name does not already exist in the database.
        Upon successful creation, a status code of 201 (Created) is returned, indicating that the Icons Point Of Interest has been successfully added.`
  },
  UPDATE_POINTS_OF_INTEREST_ICON: {
    summary: 'Update Icons Point Of Interest Info',
    description: `    This endpoint allows users to update a Icons Point Of Interest.
         Additionally, it ensures that a Icons Point Of Interest with the same name does not already exist in the database.
         Furthermore, it validates the existence of the Icons Point Of Interest ID to facilitate data updates.
         Upon successful update, a status code of 200 (Ok) is returned, indicating that the Icons Point Of Interest basic info has been successfully updated.`
  },
  GET_ALL_POINTS_OF_INTEREST_ICONS_WITH_PAGINATION: {
    summary: 'Fetch One Icons Point Of Interest',
    description: `This endpoint retrieves either all or a specific icons point of interest identified by its unique ID. 
        If a icons point of interest ID is provided as a path parameter, the endpoint returns the details of that specific icons point of interest. 
        If no ID is provided, the endpoint returns details of all amenities. 
        If the requested icons point of interest ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
        Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the icons point of interest(s).`
  },
  CREATE_PORT: {
    summary: 'Create a New Port',
    description: `
      This endpoint allows users to create a new port. 
      It ensures that no port with the same name already exists in the database. 
      On successful creation, it returns a status code of 201 (Created), indicating the port has been added successfully.
    `
  },
  GET_PORT_BY_ID: {
    summary: 'Get port by Id',
    description: `
      This endpoint allows users to get port by Id. 
      Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the Port.
      If the requested port ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
      `
  },
  UPDATE_PORT: {
    summary: 'Update Port Basic Info',
    description: `    This endpoint allows users to update basic information for a port. 
    Furthermore, it validates the existence of the port ID to facilitate data updates. 
    Upon successful update, a status code of 200 (Ok) is returned, indicating that the port basic info has been successfully updated.`
  },
  GET_ALL_PORTS_WITH_FILTER_AND_PAGINATION: {
    summary: 'Retrieves Filtered and Paginated List Of All Ports',
    description: ` This endpoint allows fetching all ports from the database with filter and  pagination support. The filter and pagination information is provided through the query parameters.
    Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated list of ports.`
  },
  GET_ALL_AGGREGATOR_PORTS_WITH_FILTER_AND_PAGINATION: {
    summary: 'Retrieves Filtered and Paginated List Of All Aggregator Ports',
    description: ` This endpoint allows fetching all ports from the database with filter and  pagination support. The filter and pagination information is provided through the query parameters.
    Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated list of aggregator ports.`
  },
  GET_ALL_AGGREGATOR_PORT_MAPPINGS_WITH_FILTER_AND_PAGINATION: {
    summary: 'Retrieves Filtered and Paginated List Of All Aggregator Port Mapping',
    description: ` This endpoint allows fetching all aggregator port mapping from the database with filter and  pagination support. The filter and pagination information is provided through the query parameters.
    Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated list of aggregator port mapping.`
  },
  UPDATE_AGGREGATOR_PORT_MAPPINGS: {
    summary: 'Update Aggregator Port Mapping',
    description: `    This endpoint allows users to update a aggregator port mapping.
         Additionally, it ensures that a aggregator port mapping with the same name does not already exist in the database.
         Furthermore, it validates the existence of the aggregator port mapping ID to facilitate data updates.
         Upon successful update, a status code of 200 (Ok) is returned, indicating that the aggregator port mapping basic info has been successfully updated.`
  },
  IMPORT_AGGREGATORS_PORTS: {
    summary: 'Import Aggregator ports to Our ports',
    description: `This endpoint allows importing aggregator ports to our ports.
    Upon successful retrieval, a status code of 200 (OK) is returned.`
  },
  DELETE_AGGREGATOR_PORT: {
    summary: 'Delete an Aggregator Port',
    description: 'This endpoint allows users to delete a specified aggregator port identified by its ID.'
  }
}
