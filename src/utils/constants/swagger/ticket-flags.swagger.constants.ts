import { ApiOperationOptions } from '@nestjs/swagger'

export const TICKET_FLAG_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  CREATE_TICKET_FLAG: {
    summary: 'Create Ticket Flag',
    description: `This endpoint facilitates the creation of a new Ticket Flag. 
        It allows users to provide the necessary information for adding a new Ticket Flag. 
        The details of the Ticket Flag are provided in the request body as a JSON structure conforming to the TicketFlagDto schema. 
        If a Ticket Flag with the same name already exists, a status code of 409 (Conflict) is returned along with an appropriate message. 
        Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the Ticket Flag.`
  },
  FIND_ALL_TICKET_FLAGS: {
    summary: 'Retrieves All the Ticket Flag Services',
    description: `This endpoint allows fetching all ticket flags.
        Upon successful retrieval, a status code of 200 (OK) is returned along with the list of Ticket Flags.`
  },
  FIND_TICKET_FLAG_BY_ID: {
    summary: 'Retrieves Ticket Flag by Ticket Flag Id',
    description: `This endpoint allows fetching Ticket Flag info by ticket_flag_id.
        Upon successful retrieval, a status code of 200 (OK) is returned along with the ticket flag info.`
  },
  DELETE_TICKET_FLAG: {
    summary: 'Delete Ticket Flag',
    description: `This endpoint deletes a specific ticket flag identified by its unique ID. 
        The ticket flag ID is provided as a path parameter. 
        If the requested ticket flag ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
        Upon successful delete, a status code of 200 (OK) is returned along with a message confirming the successful delete of the ticket flag.`
  }
}
