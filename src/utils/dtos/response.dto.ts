import { HttpStatus } from '@nestjs/common'
import { ApiProperty, IntersectionType } from '@nestjs/swagger'
let counter = 0

/**
 * Function to dynamically create a response class.
 * @param dynamicDtoClass The dynamic DTO class.
 * @param dynamicEntityClass The dynamic entity class.
 * @returns A dynamically created response class.
 */
export const SUCCESS_RESPONSE = (
  dynamicDtoClass: new () => any = class EmptyClassTest1 {},
  dynamicEntityClass: new () => any = class EmptyClassTest2 {},
  resMsg = 'Test response message.',
  code = HttpStatus.OK,
  isArray = false
) => {
  // Clone the dynamic DTO and entity classes
  let firstClassName = Object.getOwnPropertyDescriptor(dynamicDtoClass, 'name')?.value
  let secondClassName = Object.getOwnPropertyDescriptor(dynamicEntityClass, 'name')?.value
  if (firstClassName === 'EmptyClassTest1') {
    firstClassName = ''
  }
  if (secondClassName === 'EmptyClassTest2') {
    secondClassName = ''
  }
  class DynamicDtoClassClone extends dynamicDtoClass {}
  class DynamicEntityClassClone extends dynamicEntityClass {}
  // Generate a unique class name based on the current timestamp
  counter++
  // Create an intersection type of the cloned DTO and entity classes
  class DynamicResponse extends IntersectionType(DynamicDtoClassClone, DynamicEntityClassClone) {}

  // Set the name of the class to the generated class name
  Object.defineProperty(DynamicResponse, 'name', {
    value: firstClassName + '_' + secondClassName + '_Data' + counter
  })

  // Define the dynamic response class
  class SuccessResponseClass {
    @ApiProperty({ example: resMsg })
      message: string

    @ApiProperty({ example: code })
      statusCode: HttpStatus

    @ApiProperty({ isArray })
      data: DynamicResponse
  }

  // Set the name of the class to the generated class name
  Object.defineProperty(SuccessResponseClass, 'name', {
    value: firstClassName + '_' + secondClassName + '_Response' + counter
  }) // successClassName })

  return SuccessResponseClass
}

/**
 * Function to create an error response class dynamically.
 * @param errorCode The error code to be included in the response.
 * @param errorMessage The error message to be included in the response.
 * @returns A dynamically created error response class.
 */
export const ERROR_RESPONSE = (errorCode, errorMessage, method = 'POST') => {
  // Generate a unique class name based on the current timestamp
  counter++
  const errorClassName = `ErrorResponse_${counter}`
  // Define the dynamic response class
  class ErrorResponseClass {
    @ApiProperty({ example: errorCode })
      statusCode: HttpStatus

    @ApiProperty({ example: '/api/v1/../..' })
      path: string

    @ApiProperty({ example: method })
      method: string

    @ApiProperty({ example: errorMessage })
      error: string
  }
  // Set the name of the class to the generated class name
  Object.defineProperty(ErrorResponseClass, 'name', { value: errorClassName })

  return ErrorResponseClass
}
