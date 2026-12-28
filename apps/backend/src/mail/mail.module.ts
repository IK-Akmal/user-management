import { Module } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { getMailConfig } from '../config/mail.config';
import { MailService } from './mail.service';

@Module({
  imports: [
    MailerModule.forRootAsync({
      useFactory: () => {
        const { transport, sender } = getMailConfig();
        return { transport, defaults: { from: sender } };
      },
    }),
  ],
  providers: [MailService],
  exports: [MailService],
})
export class MailModule {}
