import { ApiOperationOptions } from '@nestjs/swagger'

export const COMPANIES_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  CREATE_COMPANY_BASIC_INFO: {
    summary: 'Create Company Basic Info',
    description: `    This endpoint allows users to create basic information for a company. 
    Additionally, it ensures that a company with the same code does not already exist in the database. 
    Upon successful creation, a status code of 201 (Created) is returned, indicating that the company basic info has been successfully added.`
  },

  UPDATE_COMPANY_BASIC_INFO: {
    summary: 'Update Company Basic Info',
    description: `    This endpoint allows users to update basic information for a company. 
    Additionally, it ensures that a company with the same code does not already exist in the database. 
    Furthermore, it validates the existence of the company ID to facilitate data updates. 
    Upon successful update, a status code of 200 (Ok) is returned, indicating that the company basic info has been successfully updated.`
  },

  GET_ALL_COMPANIES_WITH_PAGINATION_AND_FILTER: {
    summary: 'Retrieves Paginated and Filtered List Of All Companies',
    description: `    This endpoint allows fetching all companies from the database with pagination and filter support. 
    The filter information is provided through the query parameters. 
    The pagination information is provided through the query parameters. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated list of companies.`
  },

  GET_ALL_COMPANIES_ESSENTIAL_INFO_ONLY: {
    summary: 'Retrieves Company Id, Name and Code',
    description: `    This endpoint allows fetching all companies id, name and code.
    Upon successful retrieval, a status code of 200 (OK) is returned along with the list of companies.`
  },

  UPDATE_COMPANY_STATUS: {
    summary: 'Updates Status Of Company',
    description: `    Updates the status of a company identified by its ID.
    This endpoint allows updating the status of a specific company. The company ID and the new status are provided as path parameters.
    Upon successful update, a status code of 200 (OK) is returned along with a message indicating that the company status has been updated successfully.`
  },

  UPDATE_COMPANY_FLAG: {
    summary: 'Updates Flag of Company',
    description: `    Updates the is_show_parent_vessel flag of a company identified by its ID.
      This endpoint allows updating the is_show_parent_vessel flag of a specific company. The company ID and the new flag value (true or false) are provided as path parameters.
      Upon successful update, a status code of 200 (OK) is returned along with a message indicating that the company's flag has been updated successfully.`
  },

  UPDATE_BOOKING_ALLOWED_STATUS: {
    summary: 'Update Company Booking Allowed Status',
    description: `    This endpoint enables the update of the booking allowed status for a company. 
    It allows modifying whether bookings are currently permitted for the specified company. 
    The company ID and the new booking allowed status are provided as path parameters.
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming that the company's booking status has been updated successfully.`
  },

  CREATE_COMPANY_CONTACT: {
    summary: 'Create Company Contact',
    description: `    This endpoint facilitates the creation of a new company contact. 
    It allows users to provide the necessary information for adding a new contact associated with a company. 
    The details of the company contact are provided in the request body as a JSON structure conforming to the dto.CompanyContactDto schema. 
    Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the company contact.`
  },

  UPDATE_COMPANY_CONTACT: {
    summary: 'Update Company Contact',
    description: `    This endpoint enables the update of an existing company contact. 
    It allows users to modify the details of a company contact identified by its unique ID. 
    The company contact ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the dto.CompanyContactDto schema. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the company contact.`
  },

  UPDATE_COMPANY_CONTACT_STATUS: {
    summary: 'Update Company Contact Status',
    description: `    This endpoint allows for the modification of the status of a company contact. 
    It enables users to update the status of a specific company contact identified by its unique ID. 
    The company contact ID and the new status are provided as path parameters. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the company contact status.`
  },

  GET_ALL_COMPANY_CONTACTS_WITH_PAGINATION: {
    summary: 'Retrieves Paginated List Of All Company Contacts',
    description: `    This endpoint allows fetching all company contacts from the database with pagination support. The pagination information is provided through the query parameters.
    Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated list of company contacts.`
  },

  CREATE_COMPANY_STAMP: {
    summary: 'Create Company Stamp',
    description: `    This endpoint facilitates the creation of a new company stamp. 
    It allows users to provide the necessary information for adding a new stamp associated with a company. 
    The details of the company stamp are provided in the request body as a JSON structure conforming to the dto.CompanyStampDto schema. 
    Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the company stamp.`
  },

  UPDATE_COMPANY_STAMP: {
    summary: 'Update Company Stamp',
    description: `    This endpoint enables the update of an existing company stamp. 
    It allows users to modify the details of a company stamp identified by its unique ID. 
    The company stamp ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the dto.CompanyStampDto schema. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the company stamp.`
  },

  UPDATE_COMPANY_STAMP_STATUS: {
    summary: 'Update Company Stamp Status',
    description: `    This endpoint allows for the modification of the status of a company stamp. 
    It enables users to update the status of a specific company stamp identified by its unique ID. 
    The company stamp ID and the new status are provided as path parameters. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the success So front-end maybe show update of the company stamp status.`
  },

  GET_ALL_COMPANY_STAMPS_WITH_PAGINATION: {
    summary: 'Retrieves Paginated List Of All Company Stamps',
    description: `    This endpoint allows fetching all company stamps from the database with pagination support. The pagination information is provided through the query parameters.
    Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated list of company stamps.`
  },

  CREATE_COMPANY_WEB_CHECK_IN: {
    summary: 'Create Company Web-CheckIn',
    description: `    This endpoint facilitates the creation of a new webcheckin configuration for a company. 
    It allows users to provide the necessary information for setting up webcheckin functionality associated with a company. 
    The details of the webcheckin configuration are provided in the request body as a JSON structure conforming to the dto.CompanyWebCheckInDto schema. 
    Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the company webcheckin configuration.`
  },

  UPDATE_COMPANY_WEB_CHECK_IN: {
    summary: 'Update Company Web-CheckIn',
    description: `    This endpoint enables the update of an existing WebCheckIn configuration for a company. 
    It allows users to modify the details of the webcheckin configuration identified by its unique ID. 
    The company webcheckin ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the dto.CompanyWebCheckInDto schema. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the company web-checkin configuration.`
  },

  CREATE_COMPANY_MULTI_LANGUAGE: {
    summary: 'Create Company Multi-Language',
    description: `    This endpoint facilitates the creation of multi-language support for a company. 
    It allows users to provide the necessary information for setting up multi-language capabilities associated with a company. 
    The details of the multi-language configuration are provided in the request body as a JSON structure conforming to the dto.CompanyMultiLanguageDto schema. 
    Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the company multi-language configuration.`
  },

  UPDATE_COMPANY_MULTI_LANGUAGE: {
    summary: 'Update Company Multi-Language',
    description: `    This endpoint enables the update of an existing multi-language configuration for a company. 
    It allows users to modify the details of the multi-language configuration identified by its unique ID. 
    The company multi-language ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the dto.CompanyMultiLanguageDto schema. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the company multi-language configuration.`
  },

  UPDATE_COMPANY_CANCELLATION_AMENDMENTS_FLAGS: {
    summary: 'Update Company Cancellation Amendment Flags',
    description: `    This endpoint allows for the modification of cancellation and amendment flags for a company. 
    It enables users to update the flags indicating the company's policies regarding cancellations and amendments. 
    The company ID is provided as a path parameter, while the updated flags are included in the request body as a JSON structure conforming to the dto.CompanyCancellationAmendmentFlagsDto schema. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the company's cancellation and amendment flags.`
  },

  ADD_OR_UPDATE_PORT_OFFICE: {
    summary: 'Add/Update Port Office',
    description: `    This endpoint allows adding or updating port office information in the database. 
    It accepts the port office ID as a path parameter to determine whether it's an update or addition. 
    The details of the port office are provided in the request body as a JSON structure conforming to the dto.PortOfficeDataDto schema. 
    If a port office with the provided ID exists, it updates the existing port office. 
    If not, it adds a new port office with the provided ID. 
    Upon successful update or addition, a status code of 200 (OK) is returned along with a message confirming the action.`
  },

  UPDATE_PORT_OFFICE_GOOGLE_MAP_DATA: {
    summary: 'Update Port Office Google Map Data',
    description: `    This endpoint allows updating Google Map data for a specific port office in the database. 
    It accepts the port office ID as a path parameter to specify the port office. 
    The details of the updated Google Map data for the port office are provided in the request body as a JSON structure conforming to the dto.PortOfficeDataDto schema. 
    If Google Map data for the specified port office exists, it updates the existing data. 
    If not, it returns a 404 (Not Found) status code with an appropriate message. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the action.`
  },

  UPDATE_PORT_OFFICE_INTERNET_DATA: {
    summary: 'Update Port Office Internet Data',
    description: `    This endpoint allows updating internet data for a specific port office in the database. 
    It accepts the port office ID as a path parameter to specify the port office. 
    The details of the updated internet data for the port office are provided in the request body as a JSON structure conforming to the dto.PortOfficeDataDto schema. 
    If internet data for the specified port office exists, it updates the existing data. 
    If not, it returns a 404 (Not Found) status code with an appropriate message. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the action.`
  },

  GET_ALL_PORT_OFFICES_WITH_PAGINATION: {
    summary: 'Retrieves Paginated List Of All Port Offices',
    description: `    This endpoint allows fetching all port offices from the database with pagination support. 
    The pagination information is provided through the query parameters. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated list of port offices.`
  },

  GET_PORT_OFFICE_BY_ID: {
    summary: 'Retrieves a Port Office by ID',
    description: '    This endpoint allows fetching a port office from the database by its ID. The port_office_id should be provided as a path parameter.'
  },

  ADD_OR_UPDATE_PORT_OFFICE_CONTACT: {
    summary: 'Add/Update Port Office Contact Information',
    description: `    This endpoint allows adding or updating contact information for a port office in the database. 
    It accepts the port office ID as a path parameter to determine whether it's an update or addition. 
    The details of the contact information are provided in the request body as a JSON structure conforming to the dto.PortOfficeContactDto schema. 
    If contact information for the specified port office exists, it updates the existing data. 
    If not, it adds new contact information for the port office. 
    Upon successful update or addition, a status code of 200 (OK) is returned along with a message confirming the action.`
  },

  GET_ALL_PORT_OFFICE_CONTACTS_WITH_PAGINATION: {
    summary: 'Retrieves Paginated List Of All Port Office Contacts',
    description: `    This endpoint allows fetching all port office contacts from the database with pagination support. 
    The pagination information is provided through the query parameters. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated list of port office contacts.`
  },

  ADD_OR_UPDATE_COMPANY_COMMISSION: {
    summary: 'Add/Update Company Commission',
    description: `    This endpoint allows adding or updating company commission information in the database. 
    It accepts the company commission ID as a path parameter to determine whether it's an update or addition. 
    The details of the company commission are provided in the request body as a JSON structure conforming to the CompanyCommissionDataDto schema. 
    If a company commission with the provided ID exists, it updates the existing company commission. 
    If not, it adds a new company commission with the provided ID. 
    Upon successful update or addition, a status code of 201 (Created) is returned along with a message confirming the action.`
  },

  ADD_OR_UPDATE_COMPANY_MARINE_TRAFFIC: {
    summary: 'Add/Update Company Marine Traffic Info',
    description: `    This endpoint allows adding or updating company marine traffic information in the database. 
    It accepts the company marine traffic ID as a path parameter to determine whether it's an update or addition. 
    The details of the company marine traffic are provided in the request body as a JSON structure conforming to the dto.CompanyMarineTrafficDto schema. 
    If a company marine traffic with the provided ID exists, it updates the existing company marine traffic. 
    If not, it adds a new company marine traffic with the provided ID. 
    Upon successful update or addition, a status code of 201 (Created) is returned along with a message confirming the action.`
  },

  ADD_OR_UPDATE_COMPANY_TEXTS: {
    summary: 'Add/Update Company Text',
    description: `    This endpoint allows adding or updating company text information in the database. 
    It accepts the company text ID as a path parameter to determine whether it's an update or addition. 
    The details of the company text are provided in the request body as a JSON structure conforming to the CompanyTextDataDto schema. 
    If a company text with the provided ID exists, it updates the existing company text. 
    If not, it adds a new company text with the provided ID. 
    Upon successful update or addition, a status code of 201 (Created) is returned along with a message confirming the action.`
  },

  GET_COMPANY_TEXTS_BY_WEBSITE: {
    summary: 'Retrieves Company Texts by Company ID and Website ID',
    description: `    This endpoint allows fetching company texts from the database by company ID and website ID. 
    Both company_id and website_id should be provided as path parameters. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with the company texts.`
  },

  GET_AGGREGATOR_COMPANIES: {
    summary: 'Fetch Aggregator Companies by Aggregator ID and Company ID',
    description: `    This endpoint retrieves either all companies for a specific aggregator by company or a specific company identified by its unique ID. 
    If a company ID is provided as a query parameter, the endpoint returns the details of that specific company. 
    If no company ID is provided, the endpoint returns details of all companies for the specified aggregator and company. 
    If the requested company ID or company ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the company(s).`
  },

  DELETE_AGGREGATOR_COMPANY: {
    summary: 'Delete an Aggregator Company',
    description: '    This endpoint allows users to delete a specified aggregator company identified by its ID.'
  },

  GET_AGGREGATOR_COMPANIES_ESSENTIAL_INFO_ONLY: {
    summary: 'Retrieves Companies by Aggregator ID',
    description: `    This endpoint allows fetching all companies associated with an optional aggregator ID. 
    If the aggregator ID is provided, only companies related to that aggregator will be retrieved. 
    Otherwise, all companies will be fetched. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with the list of companies.`
  },

  GET_AGGREGATOR_COMPANY_MAPPINGS: {
    summary: 'Retrieves Mapping Of All Aggregators Companies',
    description: `    This endpoint allows fetching all Mapping of Aggregators Companies. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with the list of aggregator companies mapped with our companies.`
  },

  UPDATE_AGGREGATOR_COMPANY_MAPPINGS: {
    summary: 'Update Mapping Of Aggregators Companies',
    description: `    This endpoint allows update Mapping of Aggregators Companies. 
    Upon successful retrieval, a status code of 200 (OK) is returned.`
  },

  IMPORT_AGGREGATORS_COMPANIES: {
    summary: 'Import Of Aggregators Companies to Our Companies',
    description: `    This endpoint allows Import of Aggregators Companies to Our Companies. 
    Upon successful retrieval, a status code of 200 (OK) is returned.`
  },

  ADD_COMPANY_INCENTIVE: {
    summary: 'Add Incentive per Aggregator per Year',
    description: `    This endpoint allows adding an incentive per aggregator per year for a specific company. 
    Upon successful retrieval, a status code of 200 (OK) is returned.`
  },

  GET_ONE_COMPANY_WITH_SUB_CONTENT: {
    summary: 'Retrieve one company with sub-content',
    description: '    Fetches a company including related sub-content such as Contact Data, Stamp Data, Commissions, and Incentives.'
  },

  CREATE_COMPANY_PHOTO_CATEGORY: {
    summary: 'Create Photo Category',
    description: `    This endpoint facilitates the creation of a new photo category. 
        It allows users to provide the necessary information for adding a new photo category. 
        The details of the category are provided in the request body as a JSON structure conforming to the CompanyPhotoCategoryDto schema. 
        If a category with the same name already exists, a status code of 409 (Conflict) is returned along with an appropriate message. 
        Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the photo category.`
  },

  UPDATE_VESSEL_PHOTO_CATEGORY: {
    summary: 'Update Photo Category',
    description: `    This endpoint enables the update of an existing photo category. 
        It allows users to modify the details of a photo category identified by its unique ID. 
        The category ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the VesselPhotoCategoryDto schema. 
        If a photo category with the provided ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
        If the update conflicts with an existing photo category, a status code of 409 (Conflict) is returned along with an appropriate message. 
        Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the photo category.`
  },

  UPDATE_COMPANY_PHOTO_CATEGORY_STATUS: {
    summary: 'Update Company Photo Category Status',
    description: `    This endpoint updates the status of a specific company photo category identified by its unique ID. 
        The company photo category ID and the new status are provided as path parameters. 
        If the requested company photo category ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
        Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the company photo category status.`
  },

  GET_COMPANY_PHOTO_CATEGORY: {
    summary: 'Fetch Photo Categories or One Photo Category',
    description: `    This endpoint retrieves either all photo categories or a specific photo category identified by its unique ID. 
        If a photo category ID is provided as a path parameter, the endpoint returns the details of that specific photo category. 
        If no ID is provided, the endpoint returns details of all photo categories. 
        If the requested photo category ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
        Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the photo category(s).`
  },

  UPDATE_COMPANY_TICKET_FLAG: {
    summary: 'Updates value Of company ticket flag',
    description: `    Updates the value of a company ticket flag identified by its ID.
        This endpoint allows updating the value of a specific company ticket flag. The company ticket flag ID and the new value are provided as path parameters.
        Upon successful update, a value code of 200 (OK) is returned along with a message indicating that the company ticket flag value has been updated successfully.`
  },

  CREATE_CANCELLATION_FLAG: {
    summary: 'Create cancellation flag',
    description: `This endpoint allows users to create cancellation flags for a specific company. 
        It validates that the company exists and ensures that cancellation flags are not already set for the company. 
        Upon successful creation, a status code of 201 (Created) is returned indicating that the cancellation flag has been successfully added.`
  },

  UPDATE_CANCELLATION_FLAG: {
    summary: 'Update cancellation flag',
    description: `Updates the cancellation flags for a specific company.
  This endpoint allows updating the cancellation flags of a company. The company ID and the new flag values are provided as path parameters and in the request body.
  Upon successful update, a status code of 200 (OK) is returned along with a message indicating that the cancellation flags have been updated successfully.`
  },

  GET_ALL_CANCELLATION_FLAGS_WITH_PAGINATION_AND_FILTER: {
    summary: 'Retrieves paginated and filtered list Of all cancellation flags',
    description: `This endpoint allows fetching all cancellation flags for companies from the database with pagination and filter support.
  The filter information is provided through the query parameters.
  The pagination information is provided through the query parameters.
  Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated list of cancellation flags.`
  },

  GET_CANCELLATION_FLAG_DETAILS: {
    summary: 'Retrieves cancellation flag details',
    description: 'Endpoint for retrieving detailed information about a specific cancellation flag by company ID.'
  },

  GET_CANCELLATION_FLAGS_BY_COMPANY_CODES: {
    summary: 'Retrieves cancellation flags by company codes',
    description: 'Endpoint for retrieving detailed cancellation flag information for multiple companies using a comma-separated list of company codes.'
  },

  RECALCULATE_COMPANY_PERCENATGE: {
    summary: 'Update Company Percentage',
    description: `Recalculates the percentage for a specific company This endpoint allows updating the percentage of a company. The company ID is provided as path parameters and in the request body.
    Upon successful update, a status code of 200 (OK) is returned along with a message indicating that the percentage have been updated successfully.`
  },

  UPDATE_TICKET_CONFIGURATION: {
    summary: 'Update Company Basic Ticket Configuration',
    description: `Updates the ticket configuration for a specific company This endpoint allows updating the ticket configuration of a company. The company ID is provided as path parameters and in the request body.
    Upon successful update, a status code of 200 (OK) is returned along with a message indicating that the ticket configuration have been updated successfully.`
  },

  GET_COMPANY_INCENTIVES: {
    summary: 'Get Company Incentives (Paginated, Filtered)',
    description: 'Fetches a paginated and filtered list of incentives for a specific company. Supports filtering by year and aggregator_id, as well as pagination and sorting.'
  },

  UPDATE_COMPANY_INCENTIVE: {
    summary: 'Update Company Incentive',
    description: 'Updates an existing incentive record for a company by incentive_id.'
  },

  UPDATE_LIKNOSS_UMBRELLA_FLAG: {
    summary: 'Update liknoss_umbrella flag for a company',
    description: 'Enable or disable the liknoss_umbrella flag for a specific company.'
  },

  UPDATE_COMPANY_SELLING_FLAG: {
    summary: 'Update is_disable_selling flag for a Company',
    description:
      'Toggles the is_disable_selling flag for a company. Accepts a boolean in the body to enable or disable selling. Used to hide company in booking workflow but shows in customer panel.'
  },

  CRON_SYNC_AGGREGATOR_COMPANIES: {
    summary: 'Sync aggregator companies via cron',
    description: 'This endpoint syncs aggregator companies from the aggregator API and stores them in the database with temporary flags for review.'
  },

  GET_AGGREGATOR_DIFFERENCES_LIST: {
    summary: 'Get aggregator companies differences list',
    description:
      'This endpoint retrieves the differences between aggregator companies from the latest cron sync and existing database records, categorized into unkill, deleted, and differences sections.'
  },

  UNKILL_AGGREGATOR_COMPANIES: {
    summary: 'Unkill aggregator companies',
    description: 'This endpoint allows unkilling (reactivating) previously deleted aggregator companies by updating their status and removing temporary records.'
  },

  DELETE_AGGREGATOR_COMPANIES: {
    summary: 'Delete aggregator companies',
    description: 'This endpoint allows batch deletion of aggregator companies by marking them as deleted and removing their mappings.'
  },

  UPDATE_AGGREGATOR_COMPANIES_DIFFERENCES: {
    summary: 'Update aggregator companies differences',
    description: 'This endpoint allows updating aggregator companies with differences in name or code by applying changes from temporary records to permanent records.'
  },

  UPDATE_AGGREGATOR_COMPANY: {
    summary: 'Update aggregator company name and code',
    description: 'This endpoint allows updating the name and code of a specific aggregator company. It validates that the new code is unique and updates the record accordingly.'
  },

  UPDATE_AGGREGATOR_COMPANY_SELLING_STATUS: {
    summary: 'Update aggregator company selling status',
    description:
      'This endpoint allows updating the selling status (enable/disable) for multiple aggregator companies. Toggle ON = can sell; OFF = do not sell. This does not affect existing mappings.'
  },

  IMPORT_FIG_ISLANDS_FROM_JSON: {
    summary: 'Import Islands and Translations from JSON',
    description: `This endpoint imports islands and translations from a JSON file located at src/companies/port-offices/fig-data/islands.json. 
    It reads the JSON file, processes the islands and translations, and saves them to the database. 
    Upon successful import, a status code of 200 (OK) is returned along with a message confirming the successful import of islands and translations.`
  }
}
