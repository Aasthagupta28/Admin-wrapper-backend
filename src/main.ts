import 'dotenv/config'
import { ConfigService } from '@nestjs/config'
import { NestFactory, Reflector } from '@nestjs/core'
import { AppModule } from './app.module'
import { HttpExceptionFilter } from './utils/exceptionFilters/http-exception.filter'
import { LoggerService } from './logger/logger.service'
import * as cookieParser from 'cookie-parser'
import { ResponseInterceptor } from './utils/interceptors/response.interceptor'
import { LoggerInterceptor } from './utils/interceptors/logger.interceptor'
import { configureCoreSwagger } from './utils/config/core-swagger.config'
import * as express from 'express'
import * as path from 'path'
// Node.js v20+ has built-in crypto, no need to set it manually
// Removed: import * as nodeCrypto from 'crypto'
// Removed: ;(global as any).crypto = nodeCrypto

async function bootstrap () {
  const app = await NestFactory.create(AppModule, { bufferLogs: true })

  /**
   * Env Config => to fetch data from env files
   */
  const configService = app.get<ConfigService>(ConfigService)
  const serverPort = configService.get('server.port')
  const serverPrefix = configService.get('server.prefix')

  app.setGlobalPrefix(serverPrefix) // Adds prefix

  const cookieSecret = configService.get<string>('COOKIE_SECRET') // Use a default if not set
  app.use(cookieParser(cookieSecret)) //eslint-disable-line
  app.use('/uploads', express.static(path.resolve(process.cwd(), 'public')))
  /**
   * Logger => setup the logger to be used globally in overall application
   */
  const logger = app.get<LoggerService>(LoggerService)
  app.useLogger(logger)

  /**
   * Exception Filter => added custom exception filter to log errors with more details.
   */
  app.useGlobalFilters(new HttpExceptionFilter(logger))

  /**
   * Interceptor for the API Response => added customized version of the API response to follow best practices.
   */
  app.useGlobalInterceptors(new ResponseInterceptor(app.get(Reflector)), new LoggerInterceptor(logger))

  configureCoreSwagger(app, configService)

  // Read allowedOrigins from the configuration
  const allowedOrigins = configService.get<string[]>('server.allowedOrigins') || []

  // Enable CORS
  app.enableCors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins?.includes(origin)) {
        callback(null, true) // Allow the request if the origin is allowed or no origin is present
      } else {
        callback(new Error('Not allowed by CORS'))
      }
    },
    credentials: true // Allow credentials (cookies) to be sent
  })

  await app.listen(serverPort)
}
bootstrap()
