import { ApiOperationOptions } from '@nestjs/swagger'

export const COMMON_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  SOFT_DELETE_ENTITY: {
    summary: 'Soft Delete Record',
    description: `This endpoint enables dynamic soft deletion of a record.
        The "table" query parameter specifies the table name from which records are to be soft deleted.
        The "pk_id" query parameter indicates the primary ID of the table for the record to be soft deleted.
        Upon successful soft deletion, a status code of 200 (OK) is returned.`
  },
  HARD_DELETE_ENTITY: {
    summary: 'Hard Delete Record',
    description: `    This endpoint facilitates dynamic hard deletion of a record.
    The "table" query parameter specifies the table name from which records are to be hard deleted.
    The "pk_id" query parameter indicates the primary ID of the table for the record to be hard deleted.
    Upon successful hard deletion, a status code of 200 (OK) is returned.`
  },
  FETCH_AGGREGATOR_MAPPINGS: {
    summary: 'Fetch All Aggregator Mappings data',
    description: '    This endpoint fetches all aggregator and our data mappings.'
  },
  UPDATE_CODES_JSON_FROM_AGGREGATOR_MAPPINGS: {
    summary: 'Update codes.json with latest Aggregator Mappings',
    description: 'This endpoint fetches the latest aggregator mappings and updates the codes.json files in both the src and dist directories.'
  },
  FETCH_ESSENTIAL_DATA_FOR_DROP_DOWN: {
    summary: 'Fetch Essential Data needed for drop-down for any module',
    description: `    Fetches essential data for drop-downs from a specified table and columns.
    This function ensures that only allowed entities and columns are accessed.
    If an entity or column is not allowed, a NotFoundException is thrown.`
  }
}
