import { MailerService } from '@nestjs-modules/mailer'
import { Injectable } from '@nestjs/common'

@Injectable()
export class SendEmailUtility {
  // eslint-disable-next-line
  constructor(private readonly mailerService: MailerService) {}

  async sendResetPasswordLink (email: string, resetPasswordUrl: string) {
    await this.mailerService.sendMail({
      template: './reset-password',
      context: {
        resetPasswordUrl
      },
      subject: `Reset Password Ferry Tickets : "${email}"`,
      to: email, //eslint-disable-line
    })
  }

  async sendCodeToSetup2fa (email: string, code: number) {
    await this.mailerService.sendMail({
      template: './setup-2fa',
      context: {
        code
      },
      subject: `Setup Two-Factor Authentication Code : Ferry Tickets "${email}"`,
      to: email, //eslint-disable-line
    })
  }

  async sendEmailToAffiliate (email: string, template: string) {
    await this.mailerService.sendMail({
      html: template,
      subject: `Affiliate email: Greeka ${email}`,
      to: email
    })
  }
}
