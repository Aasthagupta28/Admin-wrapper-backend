import { Module } from '@nestjs/common'
import { LoggerModule } from '../../logger/logger.module'
import { CompanyPhotoCategoriesController } from './company-photo-categories.controller'
import { CompanyPhotoCategoriesRepository } from './company-photo-categories.repository'
import { CompanyPhotoCategoriesService } from './company-photo-categories.service'

@Module({
  imports: [LoggerModule],
  controllers: [CompanyPhotoCategoriesController],
  providers: [CompanyPhotoCategoriesService, CompanyPhotoCategoriesRepository]
})
export class CompanyPhotoCategoriesModule {}
