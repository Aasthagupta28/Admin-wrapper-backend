import * as Joi from 'joi'

export const validationSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production'),

  ADMINISTRATION_DB_HOST: Joi.string().required(),
  ADMINISTRATION_DB_PORT: Joi.number().integer().min(1).max(65535).required(),
  ADMINISTRATION_DB_USERNAME: Joi.string().required(),
  ADMINISTRATION_DB_PASSWORD: Joi.string().required(),
  ADMINISTRATION_DB_NAME: Joi.string().required()

})
