import { DefaultNamingStrategy, NamingStrategyInterface, Table } from 'typeorm'
import crypto from 'crypto'

export class CustomNamingStrategy extends DefaultNamingStrategy implements NamingStrategyInterface {
  private readonly maxIdentifierLength = 63

  private shortenName (name: string): string {
    if (name.length <= this.maxIdentifierLength) {
      return name
    }
    const hash = crypto.createHash('md5').update(name).digest('hex').slice(0, 8)
    return `${name.slice(0, this.maxIdentifierLength - 9)}_${hash}`
  }

  indexName (tableOrName: Table, columnNames: string[], where?: string): string {
    const tableName = this.getTableName(tableOrName.name)
    const name = `IDX_${tableName}_${columnNames.join('_')}`
    return this.shortenName(name)
  }

  uniqueConstraintName (tableOrName: Table, columnNames: string[]): string {
    const tableName = this.getTableName(tableOrName.name)
    const name = `UQ_${tableName}_${columnNames.join('_')}`
    return this.shortenName(name)
  }

  foreignKeyName (tableOrName: Table, columnNames: string[]): string {
    const tableName = this.getTableName(tableOrName.name)
    const name = `FK_${tableName}_${columnNames.join('_')}`
    return this.shortenName(name)
  }

  primaryKeyName (tableOrName: Table, columnNames: string[]): string {
    const tableName = this.getTableName(tableOrName.name)
    const name = `PK_${tableName}_${columnNames.join('_')}`
    return this.shortenName(name)
  }

  // Get table name with schema included
  protected getTableName (tableOrName: string | Table): string {
    let schemaName = ''
    let tableName = ''

    if (typeof tableOrName === 'string') {
      // If tableOrName is a string, it should follow the format 'schema.table'
      const parts = tableOrName.split('.')
      if (parts.length === 2) {
        schemaName = parts[0]
        tableName = parts[1]
      } else {
        tableName = parts[0]
      }
    } else {
      // If it's a Table instance, we get schema and name from the Table object
      schemaName = tableOrName.schema || ''
      tableName = tableOrName.name
    }

    // Format the table name as 'schema_table' if schema exists
    const fullTableName = schemaName ? `${schemaName}_${tableName}` : tableName

    // Replace any dots with underscores (optional)
    return fullTableName.replace('.', '_')
  }
}
