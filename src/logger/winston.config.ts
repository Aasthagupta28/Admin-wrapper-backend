import * as winston from 'winston'
import 'winston-daily-rotate-file'
// import * as SlackHook from 'winston-slack-webhook-transport';
// import * as winstonMongoDB from 'winston-mongodb';

/**
 * transports => This helps to configure all level of errors and their respective area to show the details.
 */

const transports = [
  /**
   * ConsoleErrors => These config is to show the logs of all types in Console.
   */
  new winston.transports.Console({
    format: winston.format.combine(
      // Add a timestamp to the console logs
      winston.format.timestamp(),
      winston.format.colorize(),
      winston.format.printf(({ timestamp, level, message, context, trace }) => {
        return `${timestamp} [${context}] ${level}: ${message}${trace ? `\n${trace}` : ''}`
      })
    )
  }),

  /**
   * Error Log File => These config is for the log file that will have all error info.
   * A log file will be created on daily basis under /logs folder
   * named as error-{{CurrentDate}}.log
   *
   */

  new winston.transports.DailyRotateFile({
    filename: 'logs/error-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    zippedArchive: true,
    level: 'error',
    maxSize: '20m',
    maxFiles: '14d',
    format: winston.format.combine(
      winston.format.timestamp(), // Add a timestamp to file logs
      winston.format.json()
    )
  }),

  /**
   * Info Log File => These config is for the log file that will have all info level logs set by User or NestApp.
   * A log file will be created on daily basis under /logs folder
   * named as application-{{CurrentDate}}.log
   *
   */

  new winston.transports.DailyRotateFile({
    filename: 'logs/application-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    zippedArchive: true,
    level: 'info',
    maxSize: '20m',
    maxFiles: '14d',
    format: winston.format.combine(
      winston.format.timestamp(), // Add a timestamp to file logs
      winston.format.json()
    )
  }),

  /**
   * Req/Res Log File => These config is for the log file that will have all info about each API request and response.
   * A log file will be created on daily basis under /logs folder
   * named as debug-{{CurrentDate}}.log
   *
   */

  new winston.transports.DailyRotateFile({
    filename: 'logs/debug-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    zippedArchive: true,
    level: 'debug',
    maxSize: '20m',
    maxFiles: '14d',
    format: winston.format.combine(
      winston.format.timestamp(), // Add a timestamp to file logs
      winston.format.json()
    )
  })

  // new SlackHook({
  //   webhookUrl: process.env.SLACK_WEBHOOK_URL || 'https://hooks.slack.com/services/YOUR/WEBHOOK/PATH',
  //   channel: '#general',
  //   username: 'LoggerBot',
  //   level: 'error',

  //   format: winston.format.combine(
  //     winston.format.timestamp(), // Add a timestamp to Slack logs
  //     winston.format.printf(({ timestamp, level, message, context, trace }) => {
  //       return `${timestamp} [${context}] ${level}: ${message}${trace ? `\n${trace}` : ''}`;
  //     }),
  //   ),
  // }),

  // new winstonMongoDB.MongoDB({
  //   level: 'info',
  //   db: 'mongodb://YOUR_DB_HOST:27017/logs_db',
  //   options: {
  //     useUnifiedTopology: true,
  //   },
  //   collection: 'logs',
  //   format: winston.format.combine(
  //     winston.format.timestamp(), // Add a timestamp to MongoDB logs
  //     winston.format.json(), // Use JSON format for MongoDB logs
  //   ),
  // }),
]

export const logger = winston.createLogger({
  levels: winston.config.syslog.levels,
  level: 'info' /*  || 'debug' || 'error' */,
  format: winston.format.json(),
  transports
})
