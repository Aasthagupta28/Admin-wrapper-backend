import { ApiOperationOptions } from '@nestjs/swagger'

export const KEYWORDS_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  CREATE_KEYWORD: {
    summary: 'Create Keyword',
    description: `
      This endpoint facilitates the creation of a new keyword. 

      It allows users to provide the necessary information for adding a new keyword. 
      The details of the keyword are provided in the request body as a JSON structure conforming to the createKeywordsDto schema. 
      Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the keyword.
      `
  },
  UPDATE_KEYWORD: {
    summary: 'Update Keyword',
    description: `
      This endpoint facilitates the update of an existing keyword. 

      Upon successful update, a status code of 200 (Updated) is returned along with a message confirming the successful update of the keyword.
      `
  },
  GET_ALL_KEYWORDS_WITH_PAGINATION: {
    summary: 'Fetch all Keywords',
    description: `
      This endpoint facilitates the fetching of all existing keywords. 

      Upon successful fetching, a status code of 200 (OK) is returned along with a message confirming the successful fetching of all keywords.
    `
  }
}
