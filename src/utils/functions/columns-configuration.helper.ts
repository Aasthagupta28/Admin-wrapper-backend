import { AdminUsers } from '@entities/administration/admin-users/admin-users.entity'
import * as entity from '../../../shared-database-module/src/databases/administration/entities/columns-configuration'
import { Modules } from '@entities/administration/common'
import { Injectable } from '@nestjs/common'
import { InjectDataSource } from '@nestjs/typeorm'
// import { moduleColumnsType } from '@shared/enums/module-columns.enums '
import { DataSource, Repository } from 'typeorm'
import { Columns, ColumnsConfigurationResponse } from '../dtos/columns-configuration.dto'
import { findRecordOrThrowError } from './database.helper'

@Injectable()
export class ColumnsConfigurationUtility extends Repository<entity.ModuleColumnSettings> {
  constructor (@InjectDataSource('administration_database') readonly dataSource: DataSource) {
    super(entity.ModuleColumnSettings, dataSource.createEntityManager())
  }

  /**
   * Retrieves column configuration for a module.
   * @param module Module entity.
   * @param adminUserId Optional admin user ID.
   * @returns Columns configuration.
   **/
  async getColumnsConfiguration (moduleName: string, adminUserId?: AdminUsers['id'] | null): Promise<{ allowedColumns: any; columnsConfiguration: ColumnsConfigurationResponse }> {
    // Getting module details by name
    const module = await findRecordOrThrowError<Modules>(this.manager, Modules, 'id', null, { name: moduleName })

    //  Finding module columns setting and module columns for requested User
    const [moduleColumns, moduleColumnSettings]: [entity.ModuleColumns[], entity.ModuleColumnSettings[]] = await Promise.all([
      this.manager.find(entity.ModuleColumns, { where: { module_id: module.id } }),
      adminUserId ? this.manager.find(entity.ModuleColumnSettings, { where: { column: { module_id: module.id }, admin_user_id: adminUserId } }) : []
    ])
    // mapping user module column setting to optimized the complexity
    const visibilityMap = moduleColumnSettings.reduce((acc, m) => ({ ...acc, [m?.column_id]: m?.is_visible }), {})

    // Preparing an object to be used in query for selection of data as per allowed columns setting
    // I think its not needed. Still not removing this part
    // const allowedColumns = moduleColumns.reduce(
    //   (m, column) => {
    //     // Determine visibility of the column
    //     const isVisible = visibilityMap[column?.id] ?? column?.is_default_visible

    //     // If the column is not visible, continue to the next column
    //     if (!isVisible || !column?.actual_column_name) return m

    //     // Handle static columns (base columns or predefined ones)
    //     if (column.type === moduleColumnsType.Static) {
    //       m.static[column?.actual_column_name as string] = true
    //     } else {
    //       if (column?.actual_column_name && column?.name) {
    //         ;(m.dynamic[column.actual_column_name] ||= []).push(column.name)
    //       }
    //     }

    //     return m
    //   },
    //   {
    //     static: {},
    //     dynamic: {},
    //   },
    // )

    const columns: Columns[] = moduleColumns
      .filter((e) => e?.actual_column_name)
      .map((moduleColumn) => ({
        id: moduleColumn.id,
        name: moduleColumn.name,
        actual_column_name: moduleColumn.actual_column_name,
        is_visible: visibilityMap[moduleColumn.id] ?? moduleColumn.is_default_visible,
        reference: moduleColumn.reference ?? null
      }))

    // .filter((column) => column?.is_visible)
    // preparing object to send in response for FE user to set table columns accordingly
    const columnsConfiguration = {
      module_name: module.name,
      module_id: module.id,
      columns
    }

    // Returning the columns and columns configuration
    return { allowedColumns: columns, columnsConfiguration }
  }
}
