export const envConfiguration = () => ({
  db: {
    administration: {
      host: process.env.ADMINISTRATION_DB_HOST,
      port: +(process.env.ADMINISTRATION_DB_PORT || 5432),
      username: process.env.ADMINISTRATION_DB_USERNAME,
      password: process.env.ADMINISTRATION_DB_PASSWORD,
      database: process.env.ADMINISTRATION_DB_NAME
    },
    reservation: {
      host: process.env.RESERVATION_DB_HOST,
      port: +(process.env.RESERVATION_DB_PORT || 5432),
      username: process.env.RESERVATION_DB_USERNAME,
      password: process.env.RESERVATION_DB_PASSWORD,
      database: process.env.RESERVATION_DB_NAME
    },
    log: {
      host: process.env.LOG_DB_HOST,
      port: +(process.env.LOG_DB_PORT || 5432),
      username: process.env.LOG_DB_USERNAME,
      password: process.env.LOG_DB_PASSWORD,
      database: process.env.LOG_DB_NAME
    },
    jwt: {
      secret: process.env.JWT_SECRET_KEY,
    }
  }
})
