import { ApiOperationOptions } from '@nestjs/swagger'

export const ROUTE_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  GET_ALL_ROUTESS_WITH_FILTER_AND_PAGINATION: {
    summary: 'Retrieves Paginated and filtered List Of All Routes',
    description: `
    This endpoint allows fetching all routes from the database with pagination and filter support. 
    The pagination information is provided through the query parameters.
    The filter information is provided through the query parameters. 
    Upon successful retrieval, a status code of 200 (OK) is returned along with the paginated and filtered list of routes.`
  }
}
