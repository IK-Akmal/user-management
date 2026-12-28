import { Injectable, Logger } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { getMailConfig } from '../config/mail.config';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly appUrl = getMailConfig().appUrl;

  constructor(private readonly mailer: MailerService) {}

  public async sendVerificationEmail(email: string, token: string) {
    const link = new URL('/verify-email', this.appUrl);
    link.hash = new URLSearchParams({ token }).toString();

    try {
      await this.mailer.sendMail({
        to: email,
        subject: 'Confirm your email address',
        text: `Confirm your email address: ${link}\n\nIf you didn't sign up, ignore this email.`,
        html: `<html><body style="font-family:Arial,sans-serif;color:#18314a">
            <h2>Confirm your email address</h2>
            <p>Open the link below to confirm your email for User Management.</p>
            <p><a href="${link}" style="display:inline-block;background:#175dcc;color:white;padding:12px 20px;border-radius:6px;text-decoration:none">Confirm email</a></p>
            <p>If you didn't sign up, ignore this email.</p>
          </body></html>`,
      });
    } catch {
      this.logger.error('Failed to send verification email via SMTP');
    }
  }
}
