import { ApiOperationOptions } from '@nestjs/swagger'

export const WEBSITES_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  GET_ALL_WEBSITES: {
    summary: 'Retrieves Website Id, Name and Status',
    description: `This endpoint allows fetching all websites id, name and status.
        Upon successful retrieval, a status code of 200 (OK) is returned along with the list of websites.`
  },
  CREATE_WEBSITE: {
    summary: 'Create Website',
    description: `This endpoint facilitates the creation of a new website.
        It allows users to provide the necessary information for adding a new website.
        The details of the website are provided in the request body as a JSON structure conforming to the WebsiteDto schema.
        If a website with the same name already exists, a status code of 409 (Conflict) is returned along with an appropriate message.
        Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the website.`
  },
  UPDATE_WEBSITE: {
    summary: 'Update Website',
    description: `This endpoint enables the update of an existing website.
        It allows users to modify the details of a website identified by its unique ID.
        The website ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the WebsiteDto schema.
        If a website with the provided ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message.
        If the update conflicts with an existing website name, a status code of 409 (Conflict) is returned along with an appropriate message.
        Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the website.`
  },
  UPDATE_WEBSITE_STATUS: {
    summary: 'Update Website Status',
    description: `This endpoint updates the status of a specific website identified by its unique ID.
        The website ID and the new status are provided as path parameters.
        If the requested website ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message.
        Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the website status.`
  },
  DELETE_WEBSITE: {
    summary: 'Delete Website',
    description: `This endpoint deletes a specific website identified by its unique ID.
        The website ID is provided as a path parameter.
        If the requested website ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message.
        Upon successful delete, a status code of 200 (OK) is returned along with a message confirming the successful delete of the website.`
  },
  GET_WEBSITE_BY_ID: {
    summary: 'Retrieves Website by Website Id',
    description: `This endpoint allows fetching website info by website_id.
        Upon successful retrieval, a status code of 200 (OK) is returned along with the website info.`
  }
}
