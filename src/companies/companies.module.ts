import { Module } from '@nestjs/common'
import { LoggerModule } from '../logger/logger.module' // Import the LoggerModule
import { CompaniesController } from './companies.controller'
import { CompaniesRepository } from './companies.repository'
import { CompaniesService } from './companies.service'
import { CompanyContactsModule } from './company-contacts/company-contacts.module'
import { CompanyPhotoCategoriesModule } from './company-photo-categories/company-photo-categories.module'
import { CompanyStampsModule } from './company-stamps/company-stamps.module'
import { ColumnsConfigurationUtility } from '../utils/functions/columns-configuration.helper'
import { CancellationFlagsModule } from './cancellation-flags/cancellation-flags.module'
import { CommonService } from 'src/common/common.service'
import { ClientsModule, Transport } from '@nestjs/microservices'
import { ConfigModule, ConfigService } from '@nestjs/config'

@Module({
  imports: [
    LoggerModule,
    CompanyStampsModule,
    CompanyContactsModule,
    CompanyPhotoCategoriesModule,
    CancellationFlagsModule,
    ClientsModule.registerAsync([
      {
        imports: [ConfigModule],
        name: 'RMQ_SUPPLIER_QUEUE',
        useFactory: async (config: ConfigService) => ({
          transport: Transport.RMQ,
          options: {
            urls: [config.get('rabbitmq.url') as string],
            queue: config.get('rabbitmq.supplierQueueName') as string,
            queueOptions: {
              durable: true
            }
          }
        }),
        inject: [ConfigService]
      },
      {
        imports: [ConfigModule],
        name: 'RMQ_BULK_EMAIL_QUEUE',
        useFactory: async (config: ConfigService) => ({
          transport: Transport.RMQ,
          options: {
            urls: [config.get('rabbitmq.url') as string],
            queue: config.get('rabbitmq.bulkEmailQueueName') as string,
            queueOptions: {
              durable: true
            }
          }
        }),
        inject: [ConfigService]
      }
    ])
  ],
  controllers: [CompaniesController],
  providers: [CompaniesService, CompaniesRepository, ColumnsConfigurationUtility, CommonService]
})
export class CompaniesModule {}
