import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { envConfiguration } from '../../../config/configuration'
import { validationSchema } from '../../../config/validation'
import * as path from 'path'

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: `${process.cwd()}/shared-database-module/config/env/${process.env.NODE_ENV ?? 'development'}.env`,
      load: [envConfiguration],
      validationSchema
    }),
    TypeOrmModule.forRootAsync({
      name: 'administration_database',
      imports: [ConfigModule],
      inject: [ConfigService], // Inject the ConfigService to access your config values
      useFactory: async (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('db.administration.host'),
        port: configService.get<number>('db.administration.port'),
        username: configService.get<string>('db.administration.username'),
        password: configService.get<string>('db.administration.password'),
        database: configService.get<string>('db.administration.database'),
        entities: [path.join(__dirname, './entities/**/*.entity{.ts,.js}'), path.join(__dirname, './views/**/*.view{.ts,.js}')],
        synchronize: false // Set to false when using migrations
        // logging: true
      })
    })
  ],
  exports: [TypeOrmModule]
})
export class AdministrationDatabaseModule {}
