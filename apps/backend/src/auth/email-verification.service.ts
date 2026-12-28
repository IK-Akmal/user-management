import { createHash, randomBytes } from 'node:crypto';
import { Injectable } from '@nestjs/common';

import { getEmailVerificationConfig } from '../config/email-verification.config';

@Injectable()
export class EmailVerificationService {
  private generateToken(): string {
    return randomBytes(32).toString('hex');
  }

  public hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  public createToken() {
    const { ttlMs } = getEmailVerificationConfig();
    const token = this.generateToken();
    const expiresAt = new Date(Date.now() + ttlMs);

    return { token, tokenHash: this.hashToken(token), expiresAt };
  }
}
