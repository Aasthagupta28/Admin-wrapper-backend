import { ApiOperationOptions } from '@nestjs/swagger'

export const BANK_TRANSACTION_FEE_SWAGGER_OPERATIONS: { [key: string]: ApiOperationOptions } = {
  CREATE_PAYMENT_BANK: {
    summary: 'Create Payment Bank',
    description: `
      This endpoint facilitates the creation of payment banks. 

      It allows users to provide the necessary information for adding a payment bank record. 
      The details of the payment bank are provided in the request body as a JSON structure. 
      Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the payment bank.
      `
  },
  UPDATE_PAYMENT_BANK: {
    summary: 'Update Payment Bank',
    description: `
      This endpoint facilitates the update of an existing payment bank. 

      Upon successful update, a status code of 200 (Updated) is returned along with a message confirming the successful update of the payment bank.
      `
  },
  GET_ALL_PAYMENT_BANKS_WITH_PAGINATION: {
    summary: 'Fetch all Payment Banks',
    description: `
      This endpoint facilitates the fetching of all existing payment banks. 

      Upon successful fetching, a status code of 200 (OK) is returned along with a message confirming the successful fetching of all payment banks.
    `
  },
  CREATE_PAYMENT_CARD_TYPE: {
    summary: 'Create Payment Card Type',
    description: `
      This endpoint facilitates the creation of payment card types. 

      It allows users to provide the necessary information for adding a payment card types record. 
      The details of the payment card types are provided in the request body as a JSON structure. 
      Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the payment card type.
      `
  },
  UPDATE_PAYMENT_CARD_TYPE: {
    summary: 'Update Payment Card Type',
    description: `
      This endpoint facilitates the update of an existing payment card types. 

      Upon successful update, a status code of 200 (Updated) is returned along with a message confirming the successful update of the payment card types.
      `
  },
  GET_ALL_PAYMENT_CARD_TYPES_WITH_PAGINATION: {
    summary: 'Fetch all Payment card types',
    description: `
      This endpoint facilitates the fetching of all existing payment card types. 

      Upon successful fetching, a status code of 200 (OK) is returned along with a message confirming the successful fetching of all payment card types.
    `
  },
  CREATE_PAYMENT_GATEWAY: {
    summary: 'Create Payment Gateway',
    description: `
      This endpoint facilitates the creation of payment gateways. 

      It allows users to provide the necessary information for adding a payment gateway record. 
      The details of the payment gateway are provided in the request body as a JSON structure. 
      Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the payment bank.
      `
  },
  UPDATE_PAYMENT_GATEWAY: {
    summary: 'Update Payment Gateway',
    description: `
      This endpoint facilitates the update of an existing payment gateway. 

      Upon successful update, a status code of 200 (Updated) is returned along with a message confirming the successful update of the payment bank.
      `
  },
  GET_ALL_PAYMENT_GATEWAYS_WITH_PAGINATION: {
    summary: 'Fetch all Payment Gateways',
    description: `
      This endpoint facilitates the fetching of all existing payment gateways. 

      Upon successful fetching, a status code of 200 (OK) is returned along with a message confirming the successful fetching of all payment banks.
    `
  },
  CREATE_BANK_TRANSACTION_FEE: {
    summary: 'Create Bank Transaction Fee',
    description: `
      This endpoint facilitates the creation of bank transaction fee. 

      It allows users to provide the necessary information for adding a bank transaction fee record. 
      The details of the bank transaction fee are provided in the request body as a JSON structure. 
      Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the bank transaction fee.
      `
  },
  UPDATE_BANK_TRANSACTION_FEE: {
    summary: 'Update Bank Transaction Fee',
    description: `
      This endpoint facilitates the update of an existing bank transaction fee. 

      Upon successful update, a status code of 200 (Updated) is returned along with a message confirming the successful update of the payment bank.
      `
  },
  GET_ALL_BANK_TRANSACTION_FEE_WITH_PAGINATION: {
    summary: 'Fetch all Bank Transaction Fee',
    description: `
      This endpoint facilitates the fetching of all existing bank transaction fee. 

      Upon successful fetching, a status code of 200 (OK) is returned along with a message confirming the successful fetching of all payment banks.
    `
  },
  CREATE_PAYPAL_COUNTRY_ZONE: {
    summary: 'Create Paypal Country Zone',
    description: `
      This endpoint facilitates the creation of Paypal Country Zones. 

      It allows users to provide the necessary information for adding a Paypal Country Zone record. 
      The details of the Paypal Country Zone are provided in the request body as a JSON structure. 
      Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the Paypal Country Zone.
      `
  },
  UPDATE_PAYPAL_COUNTRY_ZONE: {
    summary: 'Update Paypal Country Zone',
    description: `
      This endpoint facilitates the update of an existing Paypal Country Zone. 

      Upon successful update, a status code of 200 (Updated) is returned along with a message confirming the successful update of the Paypal Country Zone.
      `
  },
  GET_ALL_PAYPAL_COUNTRY_ZONES_WITH_PAGINATION: {
    summary: 'Fetch all Paypal Country Zones',
    description: `
      This endpoint facilitates the fetching of all existing Paypal Country Zones. 

      Upon successful fetching, a status code of 200 (OK) is returned along with a message confirming the successful fetching of all Paypal Country Zones.
    `
  },
  CREATE_PAYPAL_COUNTRY_TRANSACTION_FEE: {
    summary: 'Create Paypal Country Transaction Fee',
    description: `
      This endpoint facilitates the creation of Paypal Country Transaction Fees. 

      It allows users to provide the necessary information for adding a Paypal Country Transaction Fee record. 
      The details of the Paypal Country Transaction Fee are provided in the request body as a JSON structure. 
      Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the Paypal Country Transaction Fee.
      `
  },
  UPDATE_PAYPAL_COUNTRY_TRANSACTION_FEE: {
    summary: 'Update Paypal Country Transaction Fee',
    description: `
      This endpoint facilitates the update of an existing Paypal Country Transaction Fee. 

      Upon successful update, a status code of 200 (Updated) is returned along with a message confirming the successful update of the Paypal Country Transaction Fee.
      `
  },
  GET_ALL_PAYPAL_COUNTRY_TRANSACTION_FEES_WITH_PAGINATION: {
    summary: 'Fetch all Paypal Country Transaction Fees',
    description: `
      This endpoint facilitates the fetching of all existing Paypal Country Transaction Fees. 

      Upon successful fetching, a status code of 200 (OK) is returned along with a message confirming the successful fetching of all Paypal Country Transaction Fees.
    `
  },
  CREATE_PAYPAL_ZONE_TRANSACTION_FEE: {
    summary: 'Create Paypal Zone Transaction Fee',
    description: `
      This endpoint facilitates the creation of Paypal Zone Transaction Fees. 

      It allows users to provide the necessary information for adding a Paypal Zone Transaction Fee record. 
      The details of the Paypal Zone Transaction Fee are provided in the request body as a JSON structure. 
      Upon successful creation, a status code of 201 (Created) is returned along with a message confirming the successful creation of the Paypal Zone Transaction Fee.
      `
  },
  UPDATE_PAYPAL_ZONE_TRANSACTION_FEE: {
    summary: 'Update Paypal Zone Transaction Fee',
    description: `
      This endpoint facilitates the update of an existing Paypal Zone Transaction Fee. 

      Upon successful update, a status code of 200 (Updated) is returned along with a message confirming the successful update of the Paypal Zone Transaction Fee.
      `
  },
  GET_ALL_PAYPAL_ZONE_TRANSACTION_FEES_WITH_PAGINATION: {
    summary: 'Fetch all Paypal Zone Transaction Fees',
    description: `
      This endpoint facilitates the fetching of all existing Paypal Zone Transaction Fees. 

      Upon successful fetching, a status code of 200 (OK) is returned along with a message confirming the successful fetching of all Paypal Zone Transaction Fees.
    `
  }
}
