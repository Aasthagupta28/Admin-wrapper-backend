import { Module } from '@nestjs/common'
import { CompanyStampsController } from './company-stamps.controller'
import { CompanyStampsRepository } from './company-stamps.repository'
import { CompanyStampsService } from './company-stamps.service'
import { LoggerModule } from '../../logger/logger.module'

@Module({
  imports: [LoggerModule],
  controllers: [CompanyStampsController],
  providers: [CompanyStampsService, CompanyStampsRepository]
})
export class CompanyStampsModule {}
