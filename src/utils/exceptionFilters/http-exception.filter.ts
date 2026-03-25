import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common'
import { Request, Response } from 'express'
import { LoggerService } from '../../logger/logger.service'

/**
 * ExceptionFilter => This helps to get all http exceptions occurrences in overall project.
 * To log more detailed info into log Files & console.
 */

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  // eslint-disable-next-line
  constructor(private readonly logger: LoggerService) {}

  catch (exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<Response>()
    const request = ctx.getRequest<Request>()
    const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR
    const exceptionResponse = exception instanceof HttpException ? exception.getResponse() : {}
    const errorResponse = {
      statusCode: status,
      // timestamp: new Date().toLocaleDateString(),
      path: request.url,
      method: request.method,
      error: exception.message || null,
      developerError: exceptionResponse
    }

    this.logger.error(`${request.method} ${request.url}`, JSON.stringify(errorResponse), 'ExceptionFilter')

    response.status(status).json(errorResponse)
  }
}
