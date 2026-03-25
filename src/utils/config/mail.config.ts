import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { join } from 'path'

// Define the mail configuration using a factory function
export const mailConfig = {
  // Import the ConfigModule to use configuration values
  imports: [ConfigModule],
  // Inject the ConfigService to access configuration values
  inject: [ConfigService],
  // Use a factory function to create the mail configuration
  useFactory: async (configService: ConfigService) => ({
    // Configure the transport settings for the mailer
    transport: {
      // SMTP host
      host: configService.get('email.host'),
      // SMTP port
      port: configService.get('email.port'),
      // Ignore TLS if set to true (often used in development)
      ignoreTLS: false, //eslint-disable-line
      // Use secure connection (TLS/SSL) based on configuration
      secure: configService.get('email.secure'),
      // Authentication details for the SMTP server
      auth: {
        // Username for authentication
        user: configService.get('email.user'),
        // Password for authentication
        pass: configService.get('email.pass')
      }
    },
    // Enable preview mode in development environment
    preview: configService.get('server.env') === 'development',
    // Set default options for sending emails
    defaults: {
      // Default "from" address for emails
      from: configService.get('email.user')
    },
    // Configure the template settings for emails
    template: {
      dir: join(process.cwd(), 'src', 'utils', 'email-templates'), // direct access in dev tools / ts-node
      // Use Handlebars as the template engine
      adapter: new HandlebarsAdapter(),
      // Options for the Handlebars adapter
      options: {
        // Enable strict mode for Handlebars templates
        strict: true
      }
    }
  })
}
