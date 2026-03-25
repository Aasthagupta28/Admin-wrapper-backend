import { Module } from '@nestjs/common'
import { LoggerModule } from '../../logger/logger.module' // Import the LoggerModule
import { CompanyContactsController } from './company-contacts.controller'
import { CompanyContactsRepository } from './company-contacts.repository'
import { CompanyContactsService } from './company-contacts.service'

@Module({
  imports: [LoggerModule],
  controllers: [CompanyContactsController],
  providers: [CompanyContactsRepository, CompanyContactsService]
})
export class CompanyContactsModule {}
