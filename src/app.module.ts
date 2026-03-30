import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common'
// import { AppController } from './app.controller'
import { MailerModule } from '@nestjs-modules/mailer'
import { ConfigModule } from '@nestjs/config'
import { ScheduleModule } from '@nestjs/schedule'
import { envConfiguration } from 'config/configuration'
import { validationSchema } from 'config/validation'
import { AppService } from './app.service'
import { CommonModule } from './common/common.module'
import { CompaniesModule } from './companies/companies.module'
import { ContentManagementModule } from './content-management/content-management.module'
import { AdministrationDatabaseModule } from 'shared-database-module/src/databases/administration/database.module'
import { LoggerModule } from './logger/logger.module'
import { AuthenticationModule } from './authentication/authentication.module'
import { LoggerInterceptor } from './utils/interceptors/logger.interceptor'
import { LoggerMiddleware } from './utils/middlewares/logger.middleware'
import { IpWhitelistMiddleware } from './utils/middlewares/ip-whitelist.middleware'
import { mailConfig } from './utils/config/mail.config'

@Module({
  imports: [
    ScheduleModule.forRoot(),
    MailerModule.forRootAsync(mailConfig),
    CommonModule,
    AdministrationDatabaseModule,
    CompaniesModule,
    ContentManagementModule,
    LoggerModule,
    AuthenticationModule,
    ConfigModule.forRoot({
      envFilePath: `${process.cwd()}/config/env/${process.env.NODE_ENV ?? 'development'}.env`,
      load: [envConfiguration],
      validationSchema,
      isGlobal: true
    })
  ],
  controllers: [],
  providers: [AppService, LoggerInterceptor]
})

/**
 * Logger MiddleWare => To set it up for all routes in the application.
 * This will help to log all request/responses for all routes
 */
export class AppModule implements NestModule {
  configure (consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware, IpWhitelistMiddleware).forRoutes({ path: '*', method: RequestMethod.ALL })
  }
}
