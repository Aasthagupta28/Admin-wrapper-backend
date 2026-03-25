import { ApiOperationOptions } from '@nestjs/swagger'

export const VESSELS_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  CREATE_VESSEL: {
    summary: 'Create Vessel',
    description: `    This endpoint facilitates the creation of a new vessel. 
    It allows users to provide the necessary information for adding a new vessel. 
    The details of the vessel are provided in the request body as a JSON structure conforming to the VesselDto schema. 
    Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the vessel.`
  },

  CLONE_VESSEL: {
    summary: 'Clone Vessel Data From Other Vessels',
    description: `    This endpoint clone vessel data from other vessel. 
    The vessel to clone details are included in the request body as a JSON structure conforming to the CloneVesselDto schema. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful clone of vessel.`
  },

  UPDATE_VESSEL: {
    summary: 'Update Vessel',
    description: `    This endpoint enables the update of an existing vessel. 
    It allows users to modify the details of a vessel identified by its unique ID. 
    The vessel ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the VesselDto schema. 
    If a vessel with the provided ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the vessel.`
  },

  UPDATE_COMPANY_IN_VESSEL: {
    summary: 'Update Company ID in Vessel',
    description: `This endpoint allows the update of the company_id for an existing vessel. 
    The vessel is identified by its unique ID, which is provided as a path parameter, while the new company_id is included in the request body as a JSON structure conforming to the UpdateCompanyIdDto schema. 
    If a vessel with the specified ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the company_id in the vessel.`
  },

  UPDATE_VESSEL_STATUS: {
    summary: 'Update Vessel Status',
    description: `    This endpoint updates the status of a specific vessel identified by its unique ID. 
    The vessel ID and the new status are provided as path parameters. 
    If the requested vessel ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the vessel status.`
  },

  UPDATE_VESSEL_MARINE_TRAFFIC_INFO: {
    summary: 'Update Vessel Marine Traffic Info',
    description: `    This endpoint enables the update of existing marine traffic information for a vessel. 
    It allows users to modify the details of marine traffic information identified by the vessel ID. 
    If marine traffic information for the provided vessel ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the vessel marine traffic information.`
  },

  UPDATE_VESSEL_SERVICE_ONBOARD: {
    summary: 'Update Vessel Services Onboard Info',
    description: `    This endpoint updates the onboard information of a vessel's service.
    It allows users to modify the details of service onboard information identified by the vessel ID.
    If the specified vessel does not exist, it returns a 404 (Not Found) status along with an appropriate message.
    Upon successful update, it returns a 200 (OK) status along with a message confirming the successful update of the vessel service onboard information.`
  },

  UPDATE_VESSEL_PET_OPTIONS_AVAILABLE: {
    summary: 'Update Vessel Pet Option Available',
    description: `    This endpoint updates the available pet options for a vessel.
    It allows users to modify the details of pet options available identified by the vessel ID.
    If the specified vessel does not exist, it returns a 404 (Not Found) status along with an appropriate message.
    Upon successful update, it returns a 200 (OK) status along with a message confirming the successful update of the vessel pet options available information.`
  },

  SET_VESSEL_PARTIALLY_DISABLE_DATE_RANGE: {
    summary: 'Set Vessel Partially Disable Date Range Info',
    description: `    This endpoint set the partially disable date-range of a vessel.
    It allows users to modify the details of partially disable date-range information identified by the vessel ID.
    If the specified vessel does not exist, it returns a 404 (Not Found) status along with an appropriate message.
    Upon successful set, it returns a 200 (OK) status along with a message confirming the successful set of the vessel partially disable date-range information.`
  },

  SET_VESSEL_ALERT_DATE: {
    summary: 'Set Vessel Alert Date Info',
    description: `    This endpoint sets the alert date for a vessel.
    It allows users to modify the alert date information identified by the vessel ID.
    If the specified vessel does not exist, it returns a 404 (Not Found) status along with an appropriate message.
    Upon successful set, it returns a 200 (OK) status along with a message confirming the successful set of the vessel alert date information.`
  },

  DELETE_VESSEL_PARTIALLY_DISABLE_DATE_RANGE: {
    summary: 'Delete Vessel Partially Disable Date Range Info',
    description: `    This endpoint delete the partially disable date-range of a vessel's service.
    It allows users to modify the details of partially disable date-range information identified by the vessel ID.
    If the specified vessel does not exist, it returns a 404 (Not Found) status along with an appropriate message.
    Upon successful delete, it returns a 200 (OK) status along with a message confirming the successful delete of the vessel partially disable date-range information.`
  },

  FETCH_VESSEL_FLOOR_PLAN: {
    summary: 'Fetch Floor Plan from Supplier API',
    description: `    This endpoint Fetch Floor Plan from Supplier API for a vessel.
    It allows users to fetch floor plan from supplier API identified by the vessel name.
    If the specified vessel does not exist, it returns a 404 (Not Found) status along with an appropriate message.
    Upon successful update, it returns a 200 (OK) status along with a message confirming the successful fetch floor plan for a vessel.`
  },

  GET_VESSEL_FLOOR_PLAN: {
    summary: 'Fetch Floor Plan from Database',
    description: `    This endpoint Fetch Floor Plan from Database for a vessel.
    It allows users to fetch floor plan from database identified by the vessel id.
    If the specified vessel does not exist, it returns a 404 (Not Found) status along with an appropriate message.
    Upon successful update, it returns a 200 (OK) status along with a message confirming the successful get floor plan for a vessel.`
  },

  DELETE_VESSEL: {
    summary: 'Delete Vessel',
    description: `    This endpoint deletes a specific vessel identified by its unique ID. 
    The vessel ID provided as path parameters. 
    If the requested vessel ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful delete, a status code of 200 (OK) is returned along with a message confirming the successful delete of the vessel.`
  },

  GET_VESSELS: {
    summary: 'Fetch Vessels by Company or One Vessel',
    description: `    This endpoint retrieves either all vessels by Company or a specific vessel identified by its unique ID. 
    If a vessel ID is provided as a query parameter, the endpoint returns the details of that specific vessel. 
    If no vessel ID provided, the endpoint returns details of all vessels of company. 
    If the requested vessel ID of company Id does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the vessel(s).`
  },

  GET_VESSEL_WITH_SUB_CONTENT: {
    summary: 'Fetch Vessel with Sub-content',
    description: `This endpoint retrieves a specific vessel with all its related sub-content including marine traffic data, services on board, and pets available.
    The vessel ID is provided as a path parameter.
    If the requested vessel ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message.
    Upon successful retrieval, a status code of 200 (OK) is returned along with the vessel details including all sub-content.`
  },

  GET_ALL_VESSELS_ESSENTIAL_INFO_ONLY: {
    summary: 'Retrieves Vessel Id and Name',
    description: `    This endpoint allows fetching all vessels id and name.
    Upon successful retrieval, a status code of 200 (OK) is returned along with the list of vessels.`
  },

  CREATE_VESSEL_TYPE: {
    summary: 'Create Vessel Type',
    description: `    This endpoint facilitates the creation of a new vessel type. 
    It allows users to provide the necessary information for adding a new vessel type. 
    The details of the vessel type are provided in the request body as a JSON structure conforming to the VesselTypeDto schema. 
    If a vessel type with the same name already exists, a status code of 409 (Conflict) is returned along with an appropriate message. 
    Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the vessel type.`
  },

  UPDATE_VESSEL_TYPE: {
    summary: 'Update Vessel Type',
    description: `    This endpoint enables the update of an existing vessel type. 
    It allows users to modify the details of a vessel type identified by its unique ID. 
    The vessel type ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the VesselTypeDto schema. 
    If a vessel type with the provided ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    If the update conflicts with an existing vessel type name, a status code of 409 (Conflict) is returned along with an appropriate message. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the vessel type.`
  },

  UPDATE_VESSEL_TYPE_STATUS: {
    summary: 'Update Vessel Type Status',
    description: `    This endpoint updates the status of a specific vessel type identified by its unique ID. 
    The vessel type ID and the new status are provided as path parameters. 
    If the requested vessel type ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the vessel type status.`
  },

  DELETE_VESSEL_TYPE_STATUS: {
    summary: 'Delete Vessel Type Status',
    description: `    This endpoint deletes a specific vessel type identified by its unique ID. 
    The vessel type ID provided as path parameters. 
    If the requested vessel type ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful delete, a status code of 200 (OK) is returned along with a message confirming the successful delete of the vessel type.`
  },

  GET_VESSEL_TYPE: {
    summary: 'Fetch Vessel Types or One Vessel Type',
    description: `    This endpoint retrieves either all vessel types or a specific vessel type identified by its unique ID. 
    If a vessel type ID is provided as a path parameter, the endpoint returns the details of that specific vessel type. 
    If no ID is provided, the endpoint returns details of all vessel types. 
    If the requested vessel type ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the vessel type(s).`
  },

  CREATE_VESSEL_SERVICE: {
    summary: 'Create Vessel Service',
    description: `    This endpoint facilitates the creation of a new vessel service. 
    It allows users to provide the necessary information for adding a new vessel service. 
    The details of the vessel service are provided in the request body as a JSON structure conforming to the VesselServiceDto schema. 
    If a vessel service with the same name already exists, a status code of 409 (Conflict) is returned along with an appropriate message. 
    Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the vessel service.`
  },

  UPDATE_VESSEL_SERVICE: {
    summary: 'Update Vessel Service',
    description: `    This endpoint enables the update of an existing vessel service. 
    It allows users to modify the details of a vessel service identified by its unique ID. 
    The vessel service ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the VesselServiceDto schema. 
    If a vessel service with the provided ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    If the update conflicts with an existing vessel service name, a status code of 409 (Conflict) is returned along with an appropriate message. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the vessel service.`
  },

  UPDATE_VESSEL_SERVICE_STATUS: {
    summary: 'Update Vessel Service Status',
    description: `    This endpoint updates the status of a specific vessel service identified by its unique ID. 
    The vessel service ID and the new status are provided as path parameters. 
    If the requested vessel service ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the vessel service status.`
  },

  DELETE_VESSEL_SERVICE_STATUS: {
    summary: 'Delete Vessel Service',
    description: `    This endpoint deletes a specific vessel service identified by its unique ID. 
    The vessel service ID is provided as path parameters. 
    If the requested vessel service ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful delete, a status code of 200 (OK) is returned along with a message confirming the successful delete of the vessel service.`
  },

  GET_VESSEL_SERVICE: {
    summary: 'Fetch Vessel Services or One Vessel Service',
    description: `This endpoint retrieves either all vessel services or a specific vessel service identified by its unique ID. 
  If a vessel service ID is provided as a path parameter, the endpoint returns the details of that specific vessel service. 
  If no ID is provided, the endpoint returns details of all vessel services. 
  If the requested vessel service ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
  Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the vessel service(s).`
  },

  CREATE_VESSEL_FLOOR_PLAN_CATEGORY: {
    summary: 'Create Vessel Floor Plan Category',
    description: `    This endpoint facilitates the creation of a new vessel floor plan category. 
    It allows users to provide the necessary information for adding a new vessel floor plan category. 
    The details of the category are provided in the request body as a JSON structure conforming to the VesselFloorPlanCategoryDto schema. 
    If a category with the same name already exists, a status code of 409 (Conflict) is returned along with an appropriate message. 
    Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the vessel floor plan category.`
  },

  UPDATE_VESSEL_FLOOR_PLAN_CATEGORY: {
    summary: 'Update Vessel Floor Plan Category',
    description: `    This endpoint enables the update of an existing vessel floor plan category. 
    It allows users to modify the details of a vessel floor plan category identified by its unique ID. 
    The category ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the VesselFloorPlanCategoryDto schema. 
    If a vessel floor plan category with the provided ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    If the update conflicts with an existing vessel floor plan category, a status code of 409 (Conflict) is returned along with an appropriate message. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the vessel floor plan category.`
  },

  UPDATE_VESSEL_FLOOR_PLAN_CATEGORY_STATUS: {
    summary: 'Update Vessel Floor Plan Category Status',
    description: `    This endpoint updates the status of a specific vessel floor plan category identified by its unique ID. 
    The vessel floor plan category ID and the new status are provided as path parameters. 
    If the requested vessel floor plan category ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the vessel floor plan category status.`
  },

  DELETE_VESSEL_FLOOR_PLAN_CATEGORY_STATUS: {
    summary: 'Delete Vessel Floor Plan Category',
    description: `    This endpoint deletes a specific vessel floor plan category identified by its unique ID. 
    The vessel floor plan category ID is provided as a path parameter. 
    If the requested vessel floor plan category ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful deletion, a status code of 200 (OK) is returned along with a message confirming the successful deletion of the vessel floor plan category.`
  },

  GET_VESSEL_FLOOR_PLAN_CATEGORY: {
    summary: 'Fetch Vessel Floor Plan Categories or One Vessel Floor Plan Category',
    description: `This endpoint retrieves either all vessel floor plan categories or a specific vessel floor plan category identified by its unique ID. 
  If a vessel floor plan category ID is provided as a path parameter, the endpoint returns the details of that specific vessel floor plan category. 
  If no ID is provided, the endpoint returns details of all vessel floor plan categories. 
  If the requested vessel floor plan category ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
  Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the vessel floor plan category(s).`
  },

  CREATE_VESSEL_PET_OPTION: {
    summary: 'Create Vessel Pet Option',
    description: `    This endpoint facilitates the creation of a new pet option. 
    It allows users to provide the necessary information for adding a new pet option. 
    The details of the pet option are provided in the request body as a JSON structure conforming to the PetOptionDto schema. 
    If a pet option with the same name already exists, a status code of 409 (Conflict) is returned along with an appropriate message. 
    Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the pet option.`
  },

  UPDATE_VESSEL_PET_OPTION: {
    summary: 'Update Vessel Pet Option',
    description: `    This endpoint enables the update of an existing pet option. 
    It allows users to modify the details of a pet option identified by its unique ID. 
    The pet option ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the PetOptionDto schema. 
    If a pet option with the provided ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    If the update conflicts with an existing pet option name, a status code of 409 (Conflict) is returned along with an appropriate message. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the pet option.`
  },

  UPDATE_VESSEL_PET_OPTION_STATUS: {
    summary: 'Update Vessel Pet Option Status',
    description: `    This endpoint updates the status of a specific pet option identified by its unique ID. 
    The pet option ID and the new status are provided as path parameters. 
    If the requested pet option ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the pet option status.`
  },

  DELETE_VESSEL_PET_OPTION_STATUS: {
    summary: 'Delete Vessel Pet Option',
    description: `    This endpoint deletes a specific pet option identified by its unique ID. 
    The pet option ID is provided as path parameters. 
    If the requested pet option ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful delete, a status code of 200 (OK) is returned along with a message confirming the successful delete of the pet option.`
  },

  GET_VESSEL_PET_OPTION: {
    summary: 'Fetch Vessel Pet Options or One Vessel Pet Option',
    description: `This endpoint retrieves either all pet options or a specific pet option identified by its unique ID. 
  If a pet option ID is provided as a path parameter, the endpoint returns the details of that specific pet option. 
  If no ID is provided, the endpoint returns details of all pet options. 
  If the requested pet option ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
  Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the vessel pet option(s).`
  },

  CREATE_VESSEL_PHOTO_CATEGORY: {
    summary: 'Create Photo Category',
    description: `This endpoint facilitates the creation of a new photo category. 
  It allows users to provide the necessary information for adding a new photo category. 
  The details of the category are provided in the request body as a JSON structure conforming to the VesselPhotoCategoryDto schema. 
  If a category with the same name already exists, a status code of 409 (Conflict) is returned along with an appropriate message. 
  Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the photo category.`
  },

  UPDATE_VESSEL_PHOTO_CATEGORY: {
    summary: 'Update Photo Category',
    description: `This endpoint enables the update of an existing photo category. 
  It allows users to modify the details of a photo category identified by its unique ID. 
  The category ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the VesselPhotoCategoryDto schema. 
  If a photo category with the provided ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
  If the update conflicts with an existing photo category, a status code of 409 (Conflict) is returned along with an appropriate message. 
  Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the photo category.`
  },

  UPDATE_VESSEL_PHOTO_CATEGORY_STATUS: {
    summary: 'Update Vessel Photo Category Status',
    description: `This endpoint updates the status of a specific vessel photo category identified by its unique ID. 
  The vessel photo category ID and the new status are provided as path parameters. 
  If the requested vessel photo category ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
  Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the vessel photo category status.`
  },

  GET_VESSEL_PHOTO_CATEGORY: {
    summary: 'Fetch Photo Categories or One Photo Category',
    description: `This endpoint retrieves either all photo categories or a specific photo category identified by its unique ID. 
  If a photo category ID is provided as a path parameter, the endpoint returns the details of that specific photo category. 
  If no ID is provided, the endpoint returns details of all photo categories. 
  If the requested photo category ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
  Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the photo category(s).`
  },

  UPDATE_VESSEL_BIG_TEXT: {
    summary: 'Add/Update Vessel Big Text Per Website Per Language',
    description: `    This endpoint add/updates the big text per website per language. 
    The vessel ID is provided as path parameters, while the big text details are included in the request body as a JSON structure conforming to the VesselBigTextDto schema. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful add/update of big text of vessel.`
  },

  CLONE_VESSEL_BIG_TEXT: {
    summary: 'Clone Vessel Big Text From One Website To Another',
    description: `    This endpoint clone vessel big text from one website to another. 
    The vessel ID is provided as path parameters, while the big text details are included in the request body as a JSON structure conforming to the VesselBigTextCloneDto schema. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful clone of big text of vessel.`
  },

  GET_AGGREGATOR_VESSELS: {
    summary: 'Fetch Aggregator Vessels by Aggregator ID and Company ID',
    description: `    This endpoint retrieves either all vessels for a specific aggregator by company or a specific vessel identified by its unique ID. 
    If a vessel ID is provided as a query parameter, the endpoint returns the details of that specific vessel. 
    If no vessel ID is provided, the endpoint returns details of all vessels for the specified aggregator and company. 
    If the requested vessel ID or company ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the vessel(s).`
  },

  COMPARE_AGGREGATOR_VESSELS: {
    summary: 'Compare Aggregator Vessels by Aggregator IDs and Company ID',
    description: `    This endpoint retrieves vessel differences between two aggregator's vessels based on either vessel name or vessel id. 
    If a company ID is provided as a query parameter, it will compare vessels for that company only. 
    If no company ID is provided, it will compare vessels for all companies. 
    If the requested company ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the vessel(s).`
  },

  CREATE_VESSEL_VIDEO_CATEGORY: {
    summary: 'Create Video Category',
    description: `This endpoint facilitates the creation of a new video category. 
  It allows users to provide the necessary information for adding a new video category. 
  The details of the category are provided in the request body as a JSON structure conforming to the VesselVideoCategoryDto schema. 
  If a category with the same name already exists, a status code of 409 (Conflict) is returned along with an appropriate message. 
  Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the video category.`
  },

  UPDATE_VESSEL_VIDEO_CATEGORY: {
    summary: 'Update Video Category',
    description: `This endpoint enables the update of an existing video category. 
  It allows users to modify the details of a video category identified by its unique ID. 
  The category ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the VesselVideoCategoryDto schema. 
  If a video category with the provided ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
  If the update conflicts with an existing video category, a status code of 409 (Conflict) is returned along with an appropriate message. 
  Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the video category.`
  },

  GET_VESSEL_VIDEO_CATEGORY: {
    summary: 'Fetch Video Categories or One Video Category',
    description: `This endpoint retrieves either all video categories or a specific video category identified by its unique ID. 
  If a video category ID is provided as a path parameter, the endpoint returns the details of that specific video category. 
  If no ID is provided, the endpoint returns details of all video categories. 
  If the requested video category ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
  Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the video category(s).`
  },

  UPDATE_PARENT_VESSEL_TO_AGGREGATOR_VESSEL: {
    summary: 'Add or Update Parent Vessel to an Aggregator Vessel',
    description: `    This endpoint allows users to add or update a parent vessel to a specified aggregator vessel. 
The aggregator vessel is identified by its ID, and the parent vessel is identified by its ID. 
The relationship between the aggregator vessel and its parent vessel will be updated in the system.`
  },

  DELETE_AGGREGATOR_VESSEL: {
    summary: 'Delete an Aggregator Vessel',
    description: 'This endpoint allows users to delete a specified aggregator vessel identified by its ID.'
  },

  GET_AGGREGATOR_VESSELS_ESSENTIAL_INFO_ONLY: {
    summary: 'Retrieves Vessels by Aggregator ID',
    description: `This endpoint allows fetching all vessels associated with an optional aggregator ID.
If the aggregator ID is provided, only vessels related to that aggregator will be retrieved.
Otherwise, all vessels will be fetched.
Upon successful retrieval, a status code of 200 (OK) is returned along with the list of vessels.`
  },

  GET_AGGREGATOR_VESSEL_MAPPINGS: {
    summary: 'Retrieves Mapping Of All Aggregators Vessels',
    description: `This endpoint allows fetching all Mapping of Aggregators Vessels.
Upon successful retrieval, a status code of 200 (OK) is returned along with the list of aggregator vessels mapped with our vessels.`
  },

  UPDATE_AGGREGATOR_VESSEL_MAPPINGS: {
    summary: 'Update Mapping Of Aggregators Vessels',
    description: `This endpoint allows update Mapping of Aggregators Vessels.
Upon successful retrieval, a status code of 200 (OK) is returned.`
  },

  IMPORT_AGGREGATORS_VESSELS: {
    summary: 'Import Aggregator Vessels to Our vessels',
    description: `This endpoint allows importing aggregator vessels to our vessels.
Upon successful retrieval, a status code of 200 (OK) is returned.`
  },

  CRON_SYNC_AGGREGATOR_VESSELS: {
    summary: 'Sync Aggregator Vessels via Cron',
    description: `This endpoint syncs aggregator vessels via cron job.
It fetches vessels from the supplier micro-service and updates the database.
Upon successful sync, a status code of 200 (OK) is returned.`
  },

  GET_AGGREGATOR_VESSEL_DIFFERENCES_LIST: {
    summary: 'Get Aggregator Vessel Differences List',
    description: `This endpoint retrieves the list of differences between aggregator vessels and database records.
It returns vessels that need to be unkilled, deleted, or updated.
Optional company_id parameter can be provided to filter results for a specific company.`
  },

  UNKILL_AGGREGATOR_VESSELS: {
    summary: 'Unkill Aggregator Vessels',
    description: `This endpoint allows unkilling aggregator vessels that were previously marked as deleted.
It reactivates the vessels and updates their status.`
  },

  DELETE_AGGREGATOR_VESSELS: {
    summary: 'Delete Aggregator Vessels',
    description: `This endpoint allows deleting multiple aggregator vessels by their IDs.
It permanently removes the vessels from the system.`
  },

  UPDATE_AGGREGATOR_VESSELS_DIFFERENCES: {
    summary: 'Update Aggregator Vessels Differences',
    description: `This endpoint updates aggregator vessels with differences found during sync.
It applies the changes to resolve discrepancies between API and database records.`
  },

  UPDATE_AGGREGATOR_VESSEL: {
    summary: 'Update Aggregator Vessel',
    description: `This endpoint updates a specific aggregator vessel's name and code.
It modifies the vessel details in the database.`
  },

  ADD_FLOOR_PLAN_CATEGORY_DETAILS: {
    summary: 'Edit Floor Plan: Add Category Details',
    description: `This endpoint allows to add category details to the floor plan.
Upon successful retrieval, a status code of 200 (OK) is returned.`
  },

  EDIT_FLOOR_PLAN_CATEGORY_DETAILS: {
    summary: 'Edit Floor Plan: Edit Category Details',
    description: `This endpoint allows editing category details in the floor plan.
Upon successful update, a status code of 200 (OK) is returned.`
  },

  DELETE_FLOOR_PLAN_CATEGORY_DETAILS: {
    summary: 'Edit Floor Plan: Delete Category Details',
    description: `This endpoint allows deleting category details from the floor plan.
Upon successful deletion, a status code of 200 (OK) is returned.`
  }
}
