import { createParamDecorator, ExecutionContext } from '@nestjs/common'
import { AdminUsers } from '../../databases/administration/entities/admin-users/admin-users.entity'

// Custom parameter decorator to retrieve the AdminUser object from the request
export const GET_USER = createParamDecorator((data: any, executionContext: ExecutionContext): AdminUsers => {
  // Extract the HTTP request object from the execution context
  const request = executionContext.switchToHttp().getRequest()

  // Return the AdminUser object attached to the request
  return request.user // `request.user` contains the token information
})
