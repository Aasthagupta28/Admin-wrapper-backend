import { ConflictException, NotFoundException } from '@nestjs/common'
import { EntityManager, EntityTarget, FindOptionsWhere, ObjectLiteral } from 'typeorm'
import { HTTP_RESPONSE_MESSAGE } from '../constants'
import { ModulePercentages } from '@entities/administration/common/module-percentage.entity'
import { Modules } from '@entities/administration/common/module.entity'
import { companySubModules, moduleStatus, vesselSubModules } from '../enums/modules.enum'

/**
 * Creates a sorting object based on the provided sort column and sort type.
 * @param sortColumn The column to sort by. Supports nested columns separated by dot (e.g., "parent.child").
 * @param sortType The sort type ("asc" for ascending or "desc" for descending).
 * @returns The sorting object for use in database queries.
 */
export const getSortingObject = (sortColumn: string, sortType: string) => {
  if (sortColumn.includes('.')) {
    // If sort column includes dot, indicating nested columns
    const [parent, child] = sortColumn.split('.')
    return {
      [parent]: {
        [child]: sortType.toUpperCase() // Convert sort type to uppercase
      }
    }
  } else {
    // For columns without dot, return a simple object
    return {
      [sortColumn]: sortType.toUpperCase() // Convert sort type to uppercase
    }
  }
}

/**
 * Updates module percentages for a given entity.
 * @param manager The EntityManager instance to execute the queries.
 * @param subModule The sub-module name.
 * @param entityId The ID of the entity for which percentages are being updated.
 * @param percentage The percentage value to update.
 * @param isCopyFromOtherEntity Indicates whether to copy percentages from another entity.
 * @param copyFromEntityId The ID of the entity from which to copy percentages.
 */
export const updateModulePercentages = async (
  manager: EntityManager,
  subModule: vesselSubModules | companySubModules,
  entityId: number,
  percentage: number | string,
  isCopyFromOtherEntity = false,
  copyFromEntityId: number = 0
) => {
  // Find the module based on the sub-module name and status
  const dbModule = await manager.findOne(Modules, {
    where: { name: subModule, status: moduleStatus.Active }
  })

  if (dbModule) {
    if (isCopyFromOtherEntity) {
      // If copying from another entity, find the percentage of the parent module
      const dbModulePercentageParent = await manager.findOne(ModulePercentages, {
        where: { module_id: dbModule.id, entity_id: copyFromEntityId }
      })

      // If parent module's percentage is found, use it to update the percentage
      if (dbModulePercentageParent?.percentage_filled) {
        percentage = dbModulePercentageParent?.percentage_filled
      }
    }

    // Find the module percentage for the current entity
    const dbModulePercentage = await manager.findOne(ModulePercentages, {
      where: { module_id: dbModule.id, entity_id: entityId }
    })

    // Prepare a new module percentage object to create if none exists
    const modulePercentageToCreate = new ModulePercentages()

    if (dbModulePercentage) {
      // If module percentage already exists, update its percentage
      dbModulePercentage.percentage_filled = percentage
    } else {
      // If module percentage doesn't exist, create a new one
      modulePercentageToCreate.module_id = dbModule.id
      modulePercentageToCreate.entity_id = entityId
      modulePercentageToCreate.percentage_filled = percentage
    }

    // Save the module percentage to the database
    await manager.save(ModulePercentages, dbModulePercentage ?? modulePercentageToCreate)
  }
}

/**
 * Calculates the module percentage and updates it in the database.
 *
 * @param manager The EntityManager instance to execute the queries.
 * @param dto The data transfer object containing module keys.
 * @param moduleKeys The keys to check in the DTO.
 * @param subModule The sub-module name.
 * @param entityId The ID of the entity for which percentages are being updated.
 * @param isSubModule Indicates if the context is a sub-module.
 * @param isCopyFromOtherEntity Indicates whether to copy percentages from another entity.
 * @param copyFromEntityId The ID of the entity from which to copy percentages.
 */
export const calculateAndUpdateModulePercentage = async (
  manager: EntityManager,
  dto: Record<string, any>,
  moduleKeys: string[],
  subModule: vesselSubModules | companySubModules,
  entityId: number,
  isSubModule = false,
  isCopyFromOtherEntity = false,
  copyFromEntityId = 0
): Promise<number> => {
  // Calculate percentage
  let count = 0
  for (const key of moduleKeys) {
    const isValid = dto[key] != null && dto[key]
    if (isValid) count++
  }
  let percentage = moduleKeys.length > 0 ? Math.ceil((count * 100) / moduleKeys.length) : 0
  if (count > 0 && isSubModule) percentage = 100

  // Fetch the module
  const dbModule = await manager.findOne(Modules, {
    where: { name: subModule, status: moduleStatus.Active }
  })

  if (dbModule) {
    if (isCopyFromOtherEntity) {
      const parent = await manager.findOne(ModulePercentages, {
        where: { module_id: dbModule.id, entity_id: copyFromEntityId }
      })

      if (parent?.percentage_filled != null) {
        percentage = Number(parent.percentage_filled)
      }
    }

    let modulePercentage = await manager.findOne(ModulePercentages, {
      where: { module_id: dbModule.id, entity_id: entityId }
    })

    if (modulePercentage) {
      modulePercentage.percentage_filled = percentage
    } else {
      modulePercentage = manager.create(ModulePercentages, {
        module_id: dbModule.id,
        entity_id: entityId,
        percentage_filled: percentage
      })
    }

    await manager.save(ModulePercentages, modulePercentage)
  }

  return percentage
}

/**
 * Helper method to check if a duplicate record exists.
 * @param manager The EntityManager instance to execute the query.
 * @param table The entity type to check for duplicates.
 * @param conditions Additional conditions for the query.
 * @returns A boolean indicating whether a duplicate record exists or not.
 */
export const checkIfRecordDuplicate = async <T extends ObjectLiteral>( // eslint-disable-line
  manager: EntityManager,
  table: EntityTarget<T>, // eslint-disable-line
  conditions: FindOptionsWhere<T> = {}, // eslint-disable-line
): Promise<boolean> => {
  // Query the database to find a record matching the provided conditions
  const dbRecord = await manager.findOne(table, { where: { ...conditions } })

  // If no record is found, return false (indicating no duplicate)
  if (!dbRecord) {
    return false
  } else {
    // If a record is found, return true (indicating a duplicate exists)
    return true
  }
}

/**
 * Find record in the database based on the provided criteria or throw error.
 * @param manager The entity manager used to perform database operations.
 * @param table The entity type to check for the record.
 * @param columnName The name of the column to check against.
 * @param columnValue The value of the identifier to search for.
 * @param conditions Additional conditions for the query.
 * @returns A promise resolving to the found record if it
 */
export const findRecordOrThrowError = async <T extends ObjectLiteral>( // eslint-disable-line
  manager: EntityManager,
  table: EntityTarget<T>, // eslint-disable-line
  columnName: string,
  id?: number | string | null,
  conditions: FindOptionsWhere<T> = {}, // eslint-disable-line
  customErrorMessage = '',
  relations: string[] = []
): Promise<T> => {
  const dbRecord = await manager.findOne(table, {
    where: {
      ...(id && { [columnName]: id }),
      ...conditions
    },
    relations
  })
  if (!dbRecord) {
    throw new NotFoundException(customErrorMessage ?? `Record with ${columnName} '${id}' not found`)
  } else {
    return dbRecord
  }
}

/**
 * Checks if a record exists in the database based on the provided criteria.
 * @param manager The entity manager used to perform database operations.
 * @param table The entity type to check for the record.
 * @param columnName The name of the column to check against.
 * @param id The value of the identifier to search for.
 * @param conditions Additional conditions for the query.
 * @returns A promise resolving to the found record if it
 */
export const checkIfRecordExists = async <T extends ObjectLiteral>( // eslint-disable-line
  manager: EntityManager,
  table: EntityTarget<T>, // eslint-disable-line
  columnName: string,
  id: number | string,
  conditions: FindOptionsWhere<T> = {}, // eslint-disable-line
): Promise<T | null> => {
  const dbRecord = await manager.findOne(table, {
    where: { [columnName]: id, ...conditions }
  })
  if (!dbRecord) {
    return null
  } else {
    return dbRecord
  }
}

/**
 * Checks if a record with the given criteria exists in the database.
 * Throws a ConflictException if a matching record is found.
 *
 * @param manager - The EntityManager instance.
 * @param table - The entity type to check for the record.
 * @param where - The criteria to search for.
 * @param keyword - A keyword to include in the exception message if a matching record is found.
 * @throws ConflictException - Throws an exception if a record that matches the criteria exists.
 */
export const checkIfRecordDoesNotExist = async <T extends ObjectLiteral>( // eslint-disable-line
  manager: EntityManager,
  table: EntityTarget<T>,
  where: FindOptionsWhere<T>[] | FindOptionsWhere<T>,
  keyword: string
): Promise<void> => {
  const exists = await manager.existsBy(table, where)
  if (exists) {
    throw new ConflictException(HTTP_RESPONSE_MESSAGE.CONFLICT(keyword))
  }
}

export const checkSubModuleDataExistence = async <T extends ObjectLiteral>(manager: EntityManager, table: EntityTarget<T>, where: FindOptionsWhere<T>): Promise<boolean> => {
  return (await manager.count(table, { where })) > 0
}
