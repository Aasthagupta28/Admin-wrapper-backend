import { Injectable, NestMiddleware } from '@nestjs/common'

import { Request, Response, NextFunction } from 'express'
import { LoggerService } from '../../logger/logger.service'

/**
 * LoggerMiddleware => This helps to log each request and response for debugging purpose.
 * This will help to diagnose issue with any API misbehaves.
 */
@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  // eslint-disable-next-line
  constructor(private readonly logger: LoggerService) {}

  use (request: Request, response: Response, next: NextFunction): void {
    // const { method, originalUrl, body } = request
    // this.logger.debug(`[REQ] ${method} ${originalUrl} ${JSON.stringify(body)}`)

    // const oldWrite = response.write
    // const oldEnd = response.end
    // const chunks: Uint8Array[] = []
    // response.write = function (chunk: any) {
    //   chunks.push(chunk)
    //   return oldWrite.apply(response, arguments)
    // }
    // response.end = function (chunk: any) {
    //   if (chunk) {
    //     chunks.push(chunk)
    //   }
    //   return oldEnd.apply(response, arguments)
    // }

    // response.on('finish', () => {
    //   const { statusCode } = response
    //   const responseBody = Buffer.concat(chunks).toString('utf8')
    //   this.logger.debug(`[RESP] ${method} ${originalUrl} ${statusCode} ${responseBody}`)
    // })

    next()
  }
}
