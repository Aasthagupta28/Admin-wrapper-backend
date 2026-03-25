import { ApiOperationOptions } from '@nestjs/swagger'

export const LANGUAGES_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  GET_ALL_LANGUAGES: {
    summary: 'Retrieves Language Id, Name Code and Status',
    description: `This endpoint allows fetching all languages id, name code and status.
        Upon successful retrieval, a status code of 200 (OK) is returned along with the list of languages.`
  },
  CREATE_LANGUAGE: {
    summary: 'Create Language',
    description: `This endpoint facilitates the creation of a new language.
        It allows users to provide the necessary information for adding a new language.
        The details of the language are provided in the request body as a JSON structure conforming to the LanguageDto schema.
        If a language with the same name already exists, a status code of 409 (Conflict) is returned along with an appropriate message.
        Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the language.`
  },
  UPDATE_LANGUAGE: {
    summary: 'Update Language',
    description: `This endpoint enables the update of an existing language.
        It allows users to modify the details of a language identified by its unique ID.
        The language ID is provided as a path parameter, while the updated details are included in the request body as a JSON structure conforming to the LanguageDto schema.
        If a language with the provided ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message.
        If the update conflicts with an existing language name, a status code of 409 (Conflict) is returned along with an appropriate message.
        Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the language.`
  },
  UPDATE_LANGUAGE_STATUS: {
    summary: 'Update Language Status',
    description: `This endpoint updates the status of a specific language identified by its unique ID.
        The language ID and the new status are provided as path parameters.
        If the requested language ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message.
        Upon successful update, a status code of 200 (OK) is returned along with a message confirming the successful update of the language status.`
  },
  DELETE_LANGUAGE: {
    summary: 'Delete Language',
    description: `This endpoint deletes a specific language identified by its unique ID.
        The language ID is provided as a path parameter.
        If the requested language ID does not exist, a status code of 404 (Not Found) is returned along with an appropriate message.
        Upon successful delete, a status code of 200 (OK) is returned along with a message confirming the successful delete of the language.`
  },
  GET_LANGUAGE_BY_ID: {
    summary: 'Retrieves Language by Language Id',
    description: `This endpoint allows fetching language info by language_id.
        Upon successful retrieval, a status code of 200 (OK) is returned along with the language info.`
  }
}
