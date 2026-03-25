import { ApiOperationOptions } from '@nestjs/swagger'

export const AFFILIATES_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  CREATE_AFFILIATE_BASIC_INFO: {
    summary: 'Create or Update Affiliate Basic Info',
    description: `    This endpoint allows users to create or update basic information for an affiliate. 
    It checks if an affiliate id is provided then it checks valid record and updates else it creates a new affiliate record. 
    Upon successful creation, a status code of 201 (Created) is returned, indicating that the affiliate basic info has been successfully added.`
  },

  UPDATE_AFFILIATE_CONTACT: {
    summary: 'Update Affiliate Contact',
    description: `    This endpoint enables the update or addition of an affiliate contact. 
    It allows users to modify the details of a affiliate contact identified by affiliates unique ID. 
    The affiliate_id is included in request body along with the updated details as a JSON structure conforming to the dto.AffiliateContactDto schema. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the affiliate contact.`
  },

  UPDATE_AFFILIATE_INVOICE: {
    summary: 'Update Affiliate Invoice',
    description: `    This endpoint enables the update or addition of an affiliate invoice. 
    It allows users to modify the details of a affiliate invoice identified by its unique ID. 
    The affiliate_id is included in request body along with the updated details as a JSON structure conforming to the dto.AffiliateInvoiceDto schema. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the affiliate invoice.`
  },

  UPDATE_AFFILIATE_BANK_DETAILS: {
    summary: 'Update Affiliate Bank Details',
    description: `    This endpoint enables the update or addition of an affiliate bank details.
    It allows users either to create or modify the affiliate_bank_details.
    The affiliate_bank_details is identified by its unique ID, which is included in request body in case of update.
    The affiliate_id is included in request body along with the updated details as a JSON structure conforming to the dto.AffiliateBankDetails schema.
    If a affiliate_bank_details with the specified ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the affiliate bank details.`
  },

  UPDATE_AFFILIATE_NOTES: {
    summary: 'Update Affiliate Notes',
    description: `    This endpoint enables the update or addition of an affiliate's notes. 
    It allows users to modify the details of an affiliate's notes identified by affiliates unique ID. 
    The affiliate_id is included in request body along with the updated details as a JSON structure conforming to the dto.AffiliateNotesDto schema. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the affiliate notes.`
  },

  CREATE_EMAIL_TEMPLATE: {
    summary: 'Create Email Template',
    description: `    This endpoint facilitates the creation of a new email template.
    It allows users to provide the necessary information for adding a new email template associated with an event. 
    The details of the email template are provided in the request body as a JSON structure conforming to the dto.EmailTemplateDto schema. 
    Upon successful creation, a status code of 201 (Created) is returned, indicating that the email template has been successfully added.`
  },

  UPDATE_EMAIL_TEMPLATE: {
    summary: 'Update Email Template',
    description: `    This endpoint enables the update of an existing email template. 
    It allows users to modify the details of an email template identified by its unique ID. 
    The email template unique ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the dto.EmailTemplateDto schema.
    Upon successful update, a status code of 200 (Ok) is returned along with a message confirming the successful update of the email template.`
  },

  SEND_EMAIL_TO_AFFILIATE: {
    summary: 'Send Email to Affiliate',
    description: `    This endpoint enables to update affiliate status if provided and send associated email for the event to  affiliate's email
    It allows users to modify the status of an affiliate identified by affiliates unique ID. 
    The affiliate_id is included in request body along with the details of email as a JSON structure conforming to the dto.AffiliateSendEmailDto schema. 
    Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the affiliate and sent email.`
  },

  UPDATE_AFFILIATE_IS_ACTIVE: {
    summary: 'Update Affiliate is_active flag',
    description: `    This endpoint enables the update of is_active flag of an affiliate identified by its ID.
    This endpoint allows updating the is_active flag of a specific affiliate. The new flag value (true or false) and affiliate_id are provided as path parameters.
    Upon successful update, a status code of 200 (OK) is returned along with a message indicating that the affiliate's flag has been updated successfully.`
  },

  CREATE_CLEARANCE_STATUS: {
    summary: 'Create Clearance Status',
    description: `    This endpoint facilitates the creation of a new clearance status.
    It allows users to provide the necessary information for adding a new clearance status. 
    And it adds affiliate clearances against affiliate ids and newly created clearance status ID. 
    The details of the clearance status are provided in the request body as a JSON structure conforming to the dto.ClearanceStatusDto schema. 
    Upon successful creation, a status code of 201 (Created) is returned, indicating that the clearance status has been successfully added.`
  },

  GET_RECENT_UNPAID_CLEARANCE_STATUS: {
    summary: 'Retrieves latest clearance status with status Locked',
    description: `    This endpoint allows users to fetch all the details of latest clearance status with status Locked.
    Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the Clearance Status.
    If the requested record for status Locked does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    `
  },

  UPDATE_CLEARANCE_STATUS_TO_COMPLETED: {
    summary: 'Update clearance status to Completed',
    description: `    This endpoint enables the status update of a clearance status identified by its ID.
    This endpoint allows updating the status of a specific clearance status. The clearance status ID is provided as path parameter.
    Upon successful update, a status code of 200 (OK) is returned along with a message indicating that the status of clearance status has been updated successfully.`
  },

  UPDATE_UNPAID_AFFILIATES_TO_PROCEED_TO_PAYMENT: {
    summary: 'Update unpaid affiliates to Proceed To Payment',
    description: `    This endpoint enables the status update of a affiliate clearances identified by their IDs.
    This endpoint allows updating the status of a affiliate clearances. The clearances IDs are provided as in the request body as an array of numbers.
    Upon successful update, a status code of 200 (OK) is returned with void.`
  },

  UPDATE_UNPAID_AFFILIATES_TO_PAID: {
    summary: 'Update unpaid affiliates to Paid',
    description: `    This endpoint enables the status update of a affiliate clearances identified by their IDs.
    This endpoint allows updating the status of a affiliate clearances. The clearances IDs are provided as in the request body as an array of numbers.
    Upon successful update, a status code of 200 (OK) is returned with void.`
  },

  UPDATE_UNPAID_AFFILIATE_CLEARANCE_STATUS: {
    summary: 'Update unpaid affiliate clearance status',
    description: `    This endpoint enables the status update of a affiliate clearance identified by it's unique ID.
    This endpoint allows updating the status of an affiliate clearance. The clearance ID is provided through the query parameters along with status.
    Upon successful update, a status code of 200 (OK) is returned with void.`
  },

  GET_ALL_UNPAID_AFFILIATES_WITH_PAGINATION_AND_FILTER: {
    summary: 'Retrieves Paginated and Filtered List Of All Unpaid Affiliates',
    description: `    This endpoint allows fetching all unpaid affiliates from the database with pagination and filter support. 
    The filter information is provided through the query parameters.
    The pagination information is provided through the query parameters. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated list of unpaid affiliates.`
  },

  GET_UNPAID_BOOKINGS_BY_AFFILIATE_ID: {
    summary: "Retrieves an Affiliate's Unpaid bookings Detail by ID",
    description: `    This endpoint allows users to fetch all the details of a specific affiliate's unpaid bookings by its ID. 
    It retrieves the affiliate's booking details, including its total profit, total commission.
    Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the Affiliate booking details.
    If the requested affiliate ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    `
  },

  GET_PAID_BOOKINGS_BY_AFFILIATE_ID: {
    summary: "Retrieves an Affiliate's Paid bookings Detail by ID",
    description: `    This endpoint allows users to fetch all the details of a specific affiliate's paid bookings by its ID. 
    It retrieves the affiliate's booking details, including its total profit, total commission.
    Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the Affiliate booking details.
    If the requested affiliate ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    `
  },

  GET_PAID_CLEARANCES_BY_AFFILIATE_ID: {
    summary: "Retrieves an Affiliate's Paid Clearances by ID",
    description: `    This endpoint allows users to fetch all the paid details of affiliate clearances by affiliate ID. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the Paid Affiliate Clearances.
    If the requested affiliate ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    `
  },

  GET_ALL_AFFILIATES_WITH_PAGINATION_AND_FILTER: {
    summary: 'Retrieves Paginated and Filtered List Of All Affiliates',
    description: `    This endpoint allows fetching all affiliates from the database with pagination and filter support. 
    The filter information is provided through the query parameters.
    The pagination information is provided through the query parameters. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated list of affiliates.`
  },

  GET_AFFILIATE_BY_ID: {
    summary: 'Retrieves an Affiliate Details by ID',
    description: `    This endpoint allows users to fetch all the details of a specific affiliate by its ID. 
    It retrieves the affiliate's basic information, including its contact, bank details, notes, commissions and  status.
    Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the Affiliate.
    If the requested affiliate ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    `
  },

  GET_EMAIL_TEMPLATE_BY_ID: {
    summary: 'Retrieves an Email Template by email_event_id and language_id',
    description: `    This endpoint allows users to fetch the details of a specific email template by Email Events ID and Language ID. 
    It retrieves the email template ID, including the template.
    Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the Email Template.
    If the requested combination of ID's does not exist, a status code of 404 (Not Found) is returned along with an appropriate message. 
    `
  },

  GET_ALL_EMAIL_TEMPLATES_WITH_PAGINATION_AND_FILTER: {
    summary: 'Retrieves Paginated and Filtered List Of All Email Templates',
    description: `    This endpoint allows fetching all affiliates from the database with pagination and filter support. 
    The filter information is provided through the query parameters. 
    The pagination information is provided through the query parameters. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated list of email templates.`
  },

  GET_ALL_AFFILIATES_ANALYTICS: {
    summary: 'Retrieves all analytics for affiliates by year and event type',
    description: `    This endpoint allows fetching all analytics (hits, bookings & searches) for affiliates from the database.
    The year is included in query parameters along with the event type as a JSON structure conforming to the dto.AffiliateAnalyticsDto schema.
    Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the affiliates analytics.`
  },

  GET_AFFILIATE_ANALYTICS_BY_ID: {
    summary: 'Retrieves all analytics for an affiliate by ID',
    description: `    This endpoint allows fetching all analytics (hits, bookings & searches) for an affiliate from the database.
    The affiliate_id is included in query parameters along with the event type as a JSON structure conforming to the dto.AffiliateIdDto schema.
    Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the affiliate's analytics.`
  },

  GET_AFFILIATES_YEARLY_ANALYTICS: {
    summary: 'Retrieves all yearly analytics for affiliates by year',
    description: `    This endpoint allows fetching all yearly analytics (hits, bookings, Hits vs Bookings) for affiliates from the database.
    The reservation_status is included in query parameters as a JSON structure conforming to the dto.AffiliateYearlyAnalyticsDto schema.
    Upon successful retrieval, a status code of 200 (OK) is returned along with a message confirming the successful retrieval of the yearly affiliates analytics.`
  }
}
