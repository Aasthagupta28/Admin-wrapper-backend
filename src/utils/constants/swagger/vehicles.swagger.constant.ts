import { ApiOperationOptions } from '@nestjs/swagger'

export const VEHICLES_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  CREATE_FUEL_TYPE_FOR_VEHICLE: {
    summary: 'Create Fuel Type',
    description: ` This endpoint allows users to create fuel type for vehicle. 
    Additionally, it ensures that a fuel type with the same code does not already exist in the database. 
    Upon successful creation, a status code of 201 (Created) is returned, indicating that the fuel type for the vehicle has been successfully added.`
  },
  CREATE_CAR_RENTAL_VEHICLE_TYPE: {
    summary: 'Create Car Rental Vehicle Type',
    description: ` This endpoint allows users to create car rental vehicle types for vehicle. 
    Additionally, it ensures that a car rental vehicle type with the same name does not already exist in the database. 
    Upon successful creation, a status code of 201 (Created) is returned, indicating that the car rental for the vehicle type has been successfully added.`
  },
  GET_ALL_CAR_RENTAL_VEHICLE_TYPE_WITH_PAGINATION: {
    summary: 'Get All Car Rental Vehicle Types',
    description: `This endpoint allows users to retrieve all car rental vehicle types from the database with pagination. 
    It returns a list of all car rental vehicle types stored in the database with pagination.`
  },
  GET_AGGREGATOR_VEHICLES: {
    summary: 'Fetch Aggregator Vehicles by Aggregator ID, Company ID',
    description: `
      This endpoint retrieves vehicles associated with a specific aggregator, filtered by aggregator ID, company ID.
      If an aggregator ID and company ID are provided, the endpoint returns a paginated list of vehicles for the selected aggregator and company.
      Sorting and filtering options (such as vessel ID) are available, and server-side pagination is implemented to handle large data.
      If no vehicles match the criteria, a status code of 404 (Not Found) is returned along with an appropriate message.
      Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated data of vehicles.
   `
  },
  UPDATE_AGGREGATOR_VEHICLES_MAPPINGS: {
    summary: 'Update or Create Aggregator Vehicle Mappings',
    description: `
      This endpoint updates existing mappings or creates new mappings between aggregator vehicles and internal vehicles.
      The API accepts an array of mapping objects, where each object can include the following properties:
  
      - **id**: (Optional) The primary key ID of the existing mapping record. If not provided, a new mapping record will be created.
      - **aggregator_vehicle_id**: (Required) The foreign key ID from the aggregator vehicles table.
      - **vehicle_id**: (Required) The foreign key ID from the internal vehicles table.
      - **aggregator_id**: (Required) The foreign key ID from the aggregators table.

      If an **id** is provided, the existing record is updated with the new values. If no **id** is provided, a new mapping record is created.
      The endpoint ensures that all changes (updates or creations) are handled in a transaction, ensuring database consistency.
  
      The request body accepts an array of objects, allowing multiple mappings to be updated or created in a single API call.
  
      **Response:**
      - **200 (OK)**: Upon successful update or creation of mappings, an empty object is returned.
      - **404 (Not Found)**: If any of the required data is missing or incorrect, a 404 status code is returned along with an appropriate message.
    `
  },
  GET_AGGREGATOR_VEHICLES_MAPPINGS: {
    summary: 'Fetch Aggregator Vehicle Mappings by Company ID',
    description: `
      This endpoint retrieves all vehicle mappings associated with a specific aggregator, filtered by the company ID.
      If a company ID is provided, the endpoint returns a paginated list of vehicle mappings for the selected company.
      The endpoint performs left joins with aggregator vehicles and vehicles, returning additional data such as company name, company code, vehicle name, and vehicle code.
      Server-side pagination and sorting options are also available to manage large data.
      If no vehicle mappings match the criteria, a status code of 404 (Not Found) is returned along with an appropriate message.
      Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated data of vehicle mappings.
    `
  },
  IMPORT_AGGREGATOR_VEHICLES: {
    summary: 'Import Selected Aggregator Vehicles to Accommodations',
    description: `
      This endpoint allows users to import selected vehicles from an external aggregator to their accommodations.
      
      **Request Body**:
      - **aggregator_id** (Required): The ID of the aggregator from which vehicles are being imported.
      - **selected_aggregator_vehicle_ids** (Required): An array of vehicle IDs from the aggregator that are to be imported.
      - **is_select_all** (Required): A flag indicating whether to import all vehicles from the aggregator. If true, all vehicles are imported; if false, only the selected vehicles are imported.
      
      Upon successful execution, new records are created in the **vehicles table**, and mapping records are added to the **aggregator_vehicle_mappings table**.

      **Response**:
      - **200 (OK)**: If the vehicles are successfully imported, the status code 200 is returned.
      - **404 (Not Found)**: If any required data (aggregator, vehicles) is missing or invalid, a 404 status code is returned.
    `
  },
  UPDATE_VEHICLE_ALERT_DATES: {
    summary: 'Update Vehicle Alert Date',
    description: `This endpoint allows users to alter the date for a specific vehicle. 
    It ensures that the provided vehicle ID exists and updates the date associated with that vehicle. 
    Upon successful update, a status code of 200 (OK) is returned, indicating that the vehicle's date has been successfully altered.`
  },
  UPDATE_PARTIALLY_DISABLE_DATE_FOR_VEHICLE: {
    summary: 'Update Partially Disable Date Range for Vehicle',
    description: `This endpoint allows users to update the partially disable date range (start and end) for a specific vehicle. 
    It ensures that the provided vehicle ID exists and updates the date range associated with that vehicle. 
    Upon successful update, a status code of 200 (OK) is returned, indicating that the vehicle's date range has been successfully updated.`
  },
  UPDATE_VEHICLE_BASIC_INFO: {
    summary: 'Update Basic Details of Vehicle',
    description: `This endpoint allows users to update the basic details of a specific vehicle, including the name, code, dimensions, and fuel types. 
    It ensures that the provided vehicle ID exists and updates the information associated with that vehicle. 
    Upon successful update, a status code of 200 (OK) is returned, indicating that the vehicle's basic details have been successfully updated.`
  },
  READ_VEHICLE_DETAILS: {
    summary: 'Fetch Vehicle Details',
    description: `This endpoint allows users to fetch all the details of a specific vehicle by its ID. 
    It retrieves the vehicle's basic information, including its name, code, dimensions, and associated fuel types.`
  },
  GET_ALL_VEHICLES: {
    summary: 'Fetch All Vehicle',
    description: `This endpoint allows users to fetch all vehicle by company ID. 
      It retrieves the vehicle's all information, including its name, code, dimensions, and associated fuel types.`
  },
  GET_ALL_VEHICLES_WITH_PAGINATION_AND_FILTER: {
    summary: 'Fetch All vehicles with pagination',
    description: ` This endpoint allows fetching all vehicles from the database with pagination  and filter support. 
    The filter information is provided through the query parameters. 
    The pagination information is provided through the query parameters. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated and filtered list of vehicles.`
  },
  GET_ALL_FUEL_TYPES_WITH_PAGINATION: {
    summary: 'Fetch All Fuel Types with pagination',
    description: ` This endpoint allows fetching all fuel types from the database with pagination support. 
    The pagination information is provided through the query parameters. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated list of fuel types.`
  },
  CREATE_VEHICLE: {
    summary: 'Create vehicle',
    description: ` This endpoint allows users to create vehicle. 
    Additionally, it ensures that a vehicle with the same name and country Id does not already exist in the database. 
    Upon successful creation, a status code of 201 (Created) is returned, indicating that the vehicle has been successfully added.`
  },
  GET_ALL_VEHICLE_MODELS_WITH_PAGINATION: {
    summary: 'Retrieves All Vehicle Models With Pagination',
    description: `This endpoint allows fetching all vehicle models basic info with pagination
    Upon successful retrieval, a status code of 200 (OK) is returned along with the list and count of vehicle models.`
  },
  CREATE_VEHICLE_MODELS: {
    summary: 'Create Vehicle Models record',
    description: `This endpoint allows users to create Vehicle Models. 
    Additionally, it ensures that a Vehicle Models with the same name does not already exist in the database. 
    Upon successful creation, a status code of 201 (Created) is returned, indicating that the Vehicle Models has been successfully added.`
  },
  UPDATE_VEHICLE_MODELS: {
    summary: 'Update Vehicle Models record',
    description: `This endpoint allows users to update continent record. 
    Additionally, it ensures that a Vehicle Models with the same code does not already exist in the database. 
    Furthermore, it validates the existence of the Vehicle Models ID to facilitate data updates. 
    Upon successful update, a status code of 200 (Ok) is returned, indicating that the Vehicle Models has been successfully updated.`
  },
  GET_VEHICLE_MODELS_BY_ID: {
    summary: 'Retrieves a Vehicle Models by ID',
    description: 'This endpoint allows fetching a Vehicle Models from the database by its ID. The id should be provided as a path parameter.'
  },
  UPDATE_CAR_RENTAL_VEHICLE_TYPE: {
    summary: 'Update car rental vehicle type',
    description: `This endpoint allows users to update the car rental vehicle type. 
    It ensures that the provided car rental vehicle type ID exists and updates it. 
    Upon successful update, a status code of 200 (OK) is returned, indicating that the car rental vehicle type has been successfully updated.`
  },
  UPDATE_AGGREGATOR_FUEL_TYPE_MAPPINGS: {
    summary: 'Update aggregator fuel type mapping',
    description: `This endpoint allows users to update the aggregator fuel type mapping. 
    It ensures that the provided aggregator fuel type mapping ID exists and updates it. 
    Upon successful update, a status code of 200 (OK) is returned, indicating that the aggregator fuel type mapping has been successfully updated.`
  },
  GET_AGGREGATOR_FUEL_TYPE_MAPPINGS: {
    summary: 'Retrieves All aggregator fuel type mapping with Pagination',
    description: `This endpoint allows fetching all aggregator fuel type mapping with pagination
    Upon successful retrieval, a status code of 200 (OK) is returned along with the list and count of aggregator fuel type mapping records.`
  },
  GET_AGGREGATOR_FUEL_TYPE: {
    summary: 'Retrieves All aggregator fuel type with Pagination',
    description: `This endpoint allows fetching all aggregator fuel type with pagination
    Upon successful retrieval, a status code of 200 (OK) is returned along with the list and count of aggregator fuel type records.`
  },
  IMPORT_AGGREGATORS_FUEL_TYPE: {
    summary: 'Import aggregator fuel type with Pagination',
    description: `This endpoint allows Import aggregator fuel type with pagination
    Upon successful retrieval, a status code of 200 (OK) with success message`
  },
  UPDATE_FUEL_TYPE: {
    summary: 'Update Fuel Type',
    description: `
      This endpoint facilitates the update of an existing Fuel Type. 

      Upon successful update, a status code of 200 (Updated) is returned along with a message confirming the successful update of the Fuel Type.
      `
  },
  ADD_OR_DELETE_VEHICLE_FUEL_TYPE_MAPPING: {
    summary: 'Add or Delete Vehicle Fuel Type Mapping',
    description: `
      This endpoint allows for adding a new vehicle fuel type mapping or deleting an existing one.

      - If a vehicle fuel type mapping is added, a status code of 200 (Created) is returned, along with a confirmation message.
      - If a vehicle fuel type mapping is deleted, a status code of 200 (Deleted) is returned, along with a message confirming the successful deletion.
    `
  },
  ADD_OR_DELETE_AGGREGATOR_VEHICLE_FUEL_TYPE_MAPPING: {
    summary: 'Add or Delete Vehicle Fuel Type Mapping',
    description: `
      This endpoint allows for adding a new aggregator vehicle fuel type mapping or deleting an existing one.

      - If a aggregator vehicle fuel type mapping is added, a status code of 200 (Created) is returned, along with a confirmation message.
      - If a aggregator vehicle fuel type mapping is deleted, a status code of 200 (Deleted) is returned, along with a message confirming the successful deletion.
    `
  },
  UPDATE_AGGREGATOR_VEHICLE_BASIC_INFO: {
    summary: 'Update Basic Details of Aggregator Vehicle',
    description: `This endpoint allows users to update the basic details of a specific Aggregator vehicle. 
    It ensures that the provided Aggregator vehicle ID exists and updates the information associated with that Aggregator vehicle. 
    Upon successful update, a status code of 200 (OK) is returned, indicating that the Aggregator vehicle's basic details have been successfully updated.`
  },
  DELETE_AGGREGATOR_VEHICLE: {
    summary: 'Delete an Aggregator Vehicle',
    description: 'This endpoint allows users to delete a specified aggregator vehicle identified by its ID.'
  }
}
