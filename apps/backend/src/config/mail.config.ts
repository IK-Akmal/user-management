import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  APP_URL: z.url({ protocol: /^https?$/ }),
  SMTP_HOST: z.string().trim().min(1),
  SMTP_PORT: z.coerce.number().int().min(1).max(65535),
  SMTP_USER: z.string().trim().optional(),
  SMTP_PASSWORD: z.string().optional(),
  MAIL_FROM: z.email(),
  MAIL_FROM_NAME: z.string().trim().min(1).default('User Management'),
});

export function getMailConfig() {
  const env = schema.parse(process.env);
  const production = env.NODE_ENV === 'production';
  const url = new URL(env.APP_URL);
  if (production && url.protocol !== 'https:') {
    throw new Error('APP_URL must use HTTPS in production');
  }
  const user = env.SMTP_USER;
  const pass = env.SMTP_PASSWORD;
  if ((production || user || pass) && !(user && pass)) {
    throw new Error('Set both SMTP_USER and SMTP_PASSWORD');
  }

  return {
    appUrl: url.origin,
    transport: {
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_PORT === 465,
      requireTLS: production || Boolean(user),
      auth: user && pass ? { user, pass } : undefined,
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    },
    sender: { address: env.MAIL_FROM, name: env.MAIL_FROM_NAME },
  };
}
