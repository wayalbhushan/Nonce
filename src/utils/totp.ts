import * as OTPAuth from 'otpauth';

export interface TOTPData {
  code: string;
  remainingSeconds: number;
}

export function generateTOTP(secret: string): TOTPData | null {
  try {
    const cleanedSecret = secret.trim().replace(/\s+/g, '').toUpperCase();
    const totp = new OTPAuth.TOTP({
      algorithm: 'SHA1',
      digits: 6,
      period: 30,
      secret: OTPAuth.Secret.fromBase32(cleanedSecret),
    });

    const code = totp.generate();
    const remainingSeconds = 30 - (Math.floor(Date.now() / 1000) % 30);

    return {
      code,
      remainingSeconds,
    };
  } catch (error) {
    return null;
  }
}
