import * as Joi from 'joi'

export const validationSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production'),

  SERVER_PORT: Joi.number().default(3030),

  FERRY_DEMO_API_ENDPOINT: Joi.string().required(),

  JWT_EXPIRE_IN: Joi.number().default(3600),
  JWT_SECRET_KEY: Joi.string().required(),
  COOKIE_SECRET: Joi.string().required(),

  TWO_FA_APP_NAME: Joi.string().required(),

  EMAIL_HOST: Joi.string().required(),
  EMAIL_USER: Joi.string().required(),
  EMAIL_PASS: Joi.string().required(),
  EMAIL_PORT: Joi.number().default(10000),
  EMAIL_SECURE: Joi.boolean().required(),

  FRONTEND_URL: Joi.string().required()
})
