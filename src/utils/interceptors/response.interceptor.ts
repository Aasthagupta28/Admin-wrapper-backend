import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common'
import { map, Observable } from 'rxjs'
import { Reflector } from '@nestjs/core'

/**
 * API response Object Design
 */
export interface Response<T> {
  statusCode: number
  message: string
  data: T
}

/**
 * Response Interceptor => This helps to Design the API responses by following the best practices and more user friendly.
 */
@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, Response<T>> {
  constructor(private reflector: Reflector) {} // eslint-disable-line
  intercept (context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
    return next.handle().pipe(
      map((data) => ({
        message: this.reflector.get<string>('response_message', context.getHandler()) || data.message || '',
        statusCode: context.switchToHttp().getResponse().statusCode,
        data: data?.result ? JSON.parse(data.result) : data ? JSON.parse(data) : {}
      }))
    )
  }
}
