import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common'
import { Observable, tap } from 'rxjs'
import { LoggerService } from '../../logger/logger.service'

@Injectable()
export class LoggerInterceptor implements NestInterceptor {
  // eslint-disable-next-line
  constructor(private readonly logger: LoggerService) {}
  intercept (context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest()
    this.logger.debug(`[REQ] ${req.method} ${req.originalUrl} ${JSON.stringify(req.body)}`)
    return next.handle().pipe(
      tap((data) => {
        const res = context.switchToHttp().getResponse()
        this.logger.debug(`[RESP] ${req.method} ${req.originalUrl} ${res.statusCode} ${data}`)
      })
    )
  }
}
