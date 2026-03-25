import { BadRequestException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common'
import { DataSource } from 'typeorm'
import { KEYWORD } from '../utils/constants'
import { HTTP_RESPONSE_MESSAGE } from '../utils/constants/http-response-message'
import { HARD_DELETE_ALLOWED_ENTITIES, SOFT_DELETE_ALLOWED_ENTITIES } from './constants/delete-entity.constant'
import { ESSENTIAL_DATA_ALLOWED_ENTITIES, toNestedConditions } from './constants/fetch-essential-data.constant'
import * as dto from './dto'
import { getSortingObject } from '../utils/functions/database.helper'
import { InjectDataSource } from '@nestjs/typeorm'
import { ConfigService } from '@nestjs/config'

@Injectable()
export class CommonService {
  codesJsonLocations: Array<string> = []
  // eslint-disable-next-line
  constructor(
    private readonly configService: ConfigService,
    @InjectDataSource('administration_database')
    readonly dataSource: DataSource
  ) {
    this.codesJsonLocations = this.configService.get<Array<string>>('codesJsonLocations') || []
  }

  /**
   * Soft deletes an entity from the database.
   * This function updates the status of the specified entity to indicate a soft delete.
   * @param softDeleteData An object containing data required for soft deletion:
   *                       - table: The name of the table/entity to soft delete from.
   *                       - pk_id: The primary key value of the entity to delete.
   *                       - status: Status of soft delete of the entity to delete.
   *                       - [pk_column]: Optional. The name of the primary key column. Defaults to '{table}_id'.
   * @returns A Promise that resolves with the query response if the entity is successfully soft deleted.
   *          Throws a NotFoundException if the entity to delete is not found.
   * @throws BadRequestException If any validation checks fail or an error occurs during the deletion process.
   */
  async softDeleteEntity (softDeleteData: dto.SoftDeleteDto): Promise<any> {
    try {
      // If pk_column is not provided, set it to the default value based on the table name
      this.validateDeleteParams(softDeleteData.table, SOFT_DELETE_ALLOWED_ENTITIES)

      // Create a query builder to update the status of the specified record to 'SoftDelete'
      const queryBuilder = this.dataSource.createQueryBuilder().update(softDeleteData.table).set({ status: softDeleteData.status }).where('id = :id', {
        id: softDeleteData.pk_id
      })

      // Execute the query and get the response
      const queryResponse = await queryBuilder.execute()

      // If the update affected at least one row, return the response
      if (queryResponse && queryResponse.affected && queryResponse.affected > 0) {
        return queryResponse
      } else {
        // If no rows were affected, throw a NotFoundException
        throw new NotFoundException(HTTP_RESPONSE_MESSAGE.NOT_FOUND(`${softDeleteData.table} with id ${softDeleteData.pk_id}`))
      }
    } catch (e) {
      if (e.status === HttpStatus.NOT_FOUND) {
        throw new NotFoundException(e.message)
      } else {
        // If any error occurs, throw a BadRequestException with the error message
        throw new BadRequestException(e.message)
      }
    }
  }

  /**
   * Hard deletes an entity from the database.
   * This function permanently removes the specified entity from the database.
   * @param hardDeleteData An object containing data required for hard deletion:
   *                       - table: The name of the table/entity to hard delete from.
   *                       - pk_id: The primary key value of the entity to delete.
   *                       - [pk_column]: Optional. The name of the primary key column. Defaults to '{table}_id'.
   * @returns A Promise that resolves with the query response if the entity is successfully hard deleted.
   *          Throws a NotFoundException if the entity to delete is not found.
   * @throws BadRequestException If any validation checks fail or an error occurs during the deletion process.
   */
  async hardDeleteEntity (hardDeleteData: dto.HardDeleteDto): Promise<any> {
    try {
      // Start a transaction
      // Validate delete parameters within the transaction
      this.validateDeleteParams(hardDeleteData.table, HARD_DELETE_ALLOWED_ENTITIES)

      // Create a query builder to delete the specified record
      const queryBuilder = this.dataSource.createQueryBuilder().delete().from(hardDeleteData.table).where('id = :id', {
        id: hardDeleteData.pk_id
      })

      // Execute the main delete query within the transaction
      const queryResponse = await queryBuilder.execute()

      // If the deletion affected at least one row, proceed with deleting related records
      if (queryResponse && queryResponse.affected && queryResponse.affected > 0) {
        return queryResponse
      } else {
        // If no rows were affected in the main table, throw a NotFoundException
        throw new NotFoundException(HTTP_RESPONSE_MESSAGE.NOT_FOUND(`${hardDeleteData.table} with id ${hardDeleteData.pk_id}`))
      }
    } catch (e) {
      if (e.status === HttpStatus.NOT_FOUND) {
        throw new NotFoundException(e.message)
      } else {
        // If any error occurs, throw a BadRequestException with the error message
        throw new BadRequestException(e.message)
      }
    }
  }

  /**
   * Common function to validate primary key column and table for deletion operations.
   * Throws BadRequestException if validation fails.
   * @param table The name of the table/entity to delete from.
   * @param allowedTables An array of allowed table names.
   */
  validateDeleteParams (table: string, allowedTables: string[]): void {
    // Check if the provided table name is allowed for deletion
    if (!allowedTables.includes(table)) {
      throw new BadRequestException(HTTP_RESPONSE_MESSAGE.BAD_REQUEST(KEYWORD.TABLE))
    }
  }

  async fetchEssentialDataForDropDown (fetchEssentialDataDto: dto.FetchEssentialDataDto): Promise<any> {
    // Check if the table is allowed
    if (!ESSENTIAL_DATA_ALLOWED_ENTITIES[fetchEssentialDataDto.table]) {
      throw new NotFoundException(HTTP_RESPONSE_MESSAGE.NOT_FOUND(fetchEssentialDataDto.table))
    }

    // Validate columns
    fetchEssentialDataDto.columns?.forEach((e) => {
      if (!ESSENTIAL_DATA_ALLOWED_ENTITIES[fetchEssentialDataDto.table].columnsAllowed?.includes(e)) {
        throw new NotFoundException(HTTP_RESPONSE_MESSAGE.NOT_FOUND(e))
      }
    })

    // Validate conditions
    if (fetchEssentialDataDto.conditions) {
      const conditionArray = Array.isArray(fetchEssentialDataDto.conditions) ? fetchEssentialDataDto.conditions : [fetchEssentialDataDto.conditions]
      conditionArray.forEach((conditionObj) => {
        Object.keys(conditionObj).forEach((key) => {
          if (!ESSENTIAL_DATA_ALLOWED_ENTITIES[fetchEssentialDataDto.table].conditionPropertiesAllowed.includes(key)) {
            throw new NotFoundException(HTTP_RESPONSE_MESSAGE.NOT_FOUND(key))
          }
        })
      })
    }

    // Validate relations
    fetchEssentialDataDto.relations?.forEach((e) => {
      if (!ESSENTIAL_DATA_ALLOWED_ENTITIES[fetchEssentialDataDto.table].relationsAllowed?.includes(e)) {
        throw new NotFoundException(HTTP_RESPONSE_MESSAGE.NOT_FOUND(e))
      }
    })

    const allowedColumns = ESSENTIAL_DATA_ALLOWED_ENTITIES[fetchEssentialDataDto.table].columnsAllowed

    // Transform conditions to nested format for the where clause
    const whereConditions = fetchEssentialDataDto.conditions ? toNestedConditions(fetchEssentialDataDto.conditions) : {}

    // Build the select columns array
    const flatSelect = fetchEssentialDataDto.columns?.length ? fetchEssentialDataDto.columns : allowedColumns
    // Convert flat select array to a nested select object
    const nestedSelect = flatSelect

    const repository = this.dataSource.getRepository(fetchEssentialDataDto.table)
    return await repository.find({
      relations: fetchEssentialDataDto.relations?.length ? fetchEssentialDataDto.relations : [],
      where: whereConditions, // Use transformed conditions
      select: nestedSelect, // Use nested select object for main entity and its relations
      order: {
        ...getSortingObject(fetchEssentialDataDto.sort_column ?? 'id', fetchEssentialDataDto.sort_type ?? 'DESC')
      },
      ...(fetchEssentialDataDto.limit ? { take: fetchEssentialDataDto.limit } : {}),
      ...(fetchEssentialDataDto.page && fetchEssentialDataDto.limit ? { skip: (fetchEssentialDataDto.page - 1) * fetchEssentialDataDto.limit } : {})
    })
  }
}
