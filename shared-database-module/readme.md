
# Shared Database Module

This is the repo which includes multiple databases entities and migration management code. It will use as git sub-module across multiple microservices.
<br><br>
## Explanation of POC:

 - https://docs.google.com/document/d/1TFO2fVXHHsq6p4s8PvzBzhPQAFd2coDclB7hFIuaO_U/edit#heading=h.aa7x19cqeanu
<br><br>

 ## Security Measures:
-  Create database specific user/role for migration
-  Used linting & formatting libraries such as Standard, Eslint and Preetier
-  Used Spellchecker plugin
<br><br>

## Update the submodule

```bash
$ git submodule update --init --recursive
```

## Migration Scripts

### Administration DB Migrations

#### Create a New Migration
- Script: "migration:administration:create": "npm run typeorm -- migration:create ./src/databases/administration/migrations/FileName"
- Description: Creates a new migration file in the administration/migrations directory. Replace FileName with a descriptive name for the migration. The migration file will contain the structure needed to define changes to the database schema.

#### Show Migration Status
- Script: "migration:administration:show": "npm run typeorm -- migration:show -d ./src/databases/administration/ormconfig.ts"
- Description: Displays the current status of migrations for the administration database. It shows which migrations have been executed and which are pending. This uses the specified ORM configuration file to connect to the database.

#### Generate a Migration from Changes
- Script: "migration:administration:generate": "npm run typeorm -- -d ./src/databases/administration/ormconfig.ts migration:generate ./src/databases/administration/migrations/FileName"
- Description: Automatically generates a new migration file based on changes detected in the entity files. The generated migration will be saved in the administration/migrations directory. Replace FileName with a descriptive name for the migration.

#### Run Migrations
- Script: "migration:administration:run": "npm run typeorm -- -d ./src/databases/administration/ormconfig.ts migration:run"
- Description: Executes all pending migrations for the administration database, applying the changes defined in the migration files to the database schema.

#### Revert the Last Migration
- Script: "migration:administration:revert": "npm run typeorm -- -d ./src/databases/administration/ormconfig.ts migration:revert"
- Description: Reverts the last executed migration for the administration database. This is useful for undoing changes in case of an error or if you need to make adjustments.

### Log DB Migrations

#### Create a New Migration for Log Database
- Script: "migration:log:create": "npm run typeorm -- migration:create ./src/databases/log/migrations/FileName"
- Description: Creates a new migration file in the log/migrations directory. Replace FileName with an appropriate name for the migration.

#### Show Migration Status for Log Database
- Script: "migration:log:show": "npm run typeorm -- migration:show -d ./src/databases/log/ormconfig.ts"
- Description: Displays the migration status for the log database, showing executed and pending migrations using the specified ORM configuration file.

#### Generate a Migration from Changes for Log Database
- Script: "migration:log:generate": "npm run typeorm -- -d ./src/databases/log/ormconfig.ts migration:generate ./src/databases/log/migrations/FileName"
- Description: Generates a migration file based on changes detected in the entity files for the log database. The generated migration will be saved in the log/migrations directory.

#### Run Migrations for Log Database
- Script: "migration:log:run": "npm run typeorm -- -d ./src/databases/log/ormconfig.ts migration:run"
- Description: Executes all pending migrations for the log database, applying the defined changes to the database schema.

#### Revert the Last Migration for Log Database
- Script: "migration:log:revert": "npm run typeorm -- -d ./src/databases/log/ormconfig.ts migration:revert"
- Description: Reverts the last executed migration for the log database, allowing you to undo the last set of changes.
<br><br>

### Usage

To execute any of these scripts, use the command:
npm run <script-name>
For example, to create a new migration for the administration database, run:
npm run migration:administration:create
