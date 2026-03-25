export const envConfiguration = () => ({
  server: {
    env: process.env.NODE_ENV,
    port: parseInt(process.env.APP_PORT as string),
    prefix: process.env.API_PREFIX,
    allowedOrigins: process.env.ALLOWED_ORIGINS
      ? process.env.ALLOWED_ORIGINS.split(',').map(origin => origin.trim())
      : [],
    allowedHost: process.env.ALLOWED_HOST || '',
    allowedIps: process.env.ALLOWED_IPS
      ? process.env.ALLOWED_IPS.split(',').map(ip => ip.trim())
      : []
  },
  swagger: {
    username: process.env.SWAGGER_USERNAME,
    password: process.env.SWAGGER_PASSWORD
  },

  ferryDemo: {
    apiEndpoint: process.env.FERRY_DEMO_API_ENDPOINT
  },

  twoFA: {
    appName: process.env.TWO_FA_APP_NAME
  },

  jwt: {
    secret: process.env.JWT_SECRET_KEY,
    expireIn: parseInt(process.env.JWT_EXPIRE_IN ?? '86400'),
    cookieSecret: process.env.COOKIE_SECRET,
    domain: process.env.JWT_DOMAIN
  },

  frontend: {
    url: process.env.FRONTEND_URL
  },

  bcrypt: {
    saltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS ?? '10')
  },

  email: {
    host: process.env.EMAIL_HOST || '',
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
    port: parseInt(process.env.EMAIL_PORT ?? '3000'),
    secure: process.env.EMAIL_SECURE == 'true'
  }

})
