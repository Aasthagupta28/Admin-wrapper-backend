import { DataSource } from 'typeorm'
import * as dotenv from 'dotenv'
import path from 'path'
import { validationSchema } from '../../../config/validation'

// Default to 'development' if NODE_ENV is not set
const NODE_ENV = process.env.NODE_ENV || 'development'

// Load environment variables from the corresponding .env file
const envFilePath = path.resolve(__dirname, '../../../config/env', `${NODE_ENV}.env`)
dotenv.config({ path: envFilePath })

// Validate environment variables
const { error, value } = validationSchema.validate(process.env, { allowUnknown: true })
if (error) {
  throw new Error(`Environment validation error: ${error.message}`)
}

// Determine if we're in production
const isProduction = false // NODE_ENV === 'production'

// Use .ts files in development, .js files in production
const currentDir = path.basename(__dirname)
const entitiesPath = isProduction ? path.join(__dirname, `../../../dist/src/databases/${currentDir}/entities/**/*.js`) : path.join(__dirname, 'entities/**/*.ts')

const migrationsPath = isProduction ? path.join(__dirname, `../../../dist/src/databases/${currentDir}/migrations/*.js`) : path.join(__dirname, 'migrations/*.ts')

console.log('######## DATABASE INFO ########')
console.log('Environment: ', NODE_ENV)
console.log('Host: ', value.ADMINISTRATION_DB_HOST)
console.log('DB: ', value.ADMINISTRATION_DB_NAME)
console.log('######## DATABASE INFO ########')

// Create TypeORM DataSource
// This object handles the connection to the PostgreSQL database and TypeORM functionality
const APP_DATA_SOURCE = new DataSource({
  type: 'postgres', // Type of database
  host: value.ADMINISTRATION_DB_HOST, // Hostname for the PostgreSQL server
  port: +value.ADMINISTRATION_DB_PORT, // Port number for the PostgreSQL server
  username: value.ADMINISTRATION_DB_USERNAME, // Username for the PostgreSQL connection
  password: value.ADMINISTRATION_DB_PASSWORD, // Password for the PostgreSQL connection
  database: value.ADMINISTRATION_DB_NAME, // Name of the database to connect to
  synchronize: false, // Disable automatic synchronization in production (dangerous in production)
  entities: [entitiesPath], // Dynamic path to entities based on environment (src in dev, dist in production)
  migrations: [migrationsPath], // Dynamic path to migrations based on environment
  migrationsTableName: 'migrations_typeorm', // Name of the table that stores migration history
  // ssl: isDevelopment ? false : { rejectUnauthorized: false }, // Use SSL in production, disable it in development
  logging: true // Enable logging of queries and errors
})

export default APP_DATA_SOURCE
