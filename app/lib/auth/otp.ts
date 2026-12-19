/**
 * Demo OTP implementation.
 * No Redis, database or external SMS provider.
 */

type OtpPurpose = "register" | "login";

interface OtpEntry {
  code: string;
  expiresAt: number;
  attempts: number;
}

const OTP_CODE = "123456";
const OTP_TTL = 5 * 60 * 1000;
const OTP_MAX_ATTEMPTS = 5;

const otpStore = new Map<string, OtpEntry>();

function getKey(
  phoneNumber: string,
  purpose: OtpPurpose
): string {
  return `${purpose}:${phoneNumber}`;
}

export async function createOtp(
  phoneNumber: string,
  purpose: OtpPurpose
): Promise<string> {
  const key = getKey(phoneNumber, purpose);

  otpStore.set(key, {
    code: OTP_CODE,
    expiresAt: Date.now() + OTP_TTL,
    attempts: 0,
  });

  return OTP_CODE;
}

export async function verifyOtp(
  phoneNumber: string,
  code: string,
  purpose: OtpPurpose
): Promise<{
  success: boolean;
  reason?: string;
}> {
  const key = getKey(phoneNumber, purpose);
  const entry = otpStore.get(key);

  if (!entry) {
    return {
      success: false,
      reason: "Verification code not found or expired",
    };
  }

  if (Date.now() > entry.expiresAt) {
    otpStore.delete(key);

    return {
      success: false,
      reason: "Verification code has expired",
    };
  }

  if (entry.attempts >= OTP_MAX_ATTEMPTS) {
    otpStore.delete(key);

    return {
      success: false,
      reason: "Too many verification attempts",
    };
  }

  entry.attempts++;

  if (code !== entry.code) {
    return {
      success: false,
      reason: "Invalid verification code",
    };
  }

  otpStore.delete(key);

  return {
    success: true,
  };
}

export async function saveOtp(
  purpose: OtpPurpose,
  phoneNumber: string,
  code: string
): Promise<void> {
  otpStore.set(getKey(phoneNumber, purpose), {
    code,
    expiresAt: Date.now() + OTP_TTL,
    attempts: 0,
  });
}

export async function getOtp(
  purpose: OtpPurpose,
  phoneNumber: string
): Promise<string | null> {
  const entry = otpStore.get(
    getKey(phoneNumber, purpose)
  );

  if (!entry || Date.now() > entry.expiresAt) {
    otpStore.delete(getKey(phoneNumber, purpose));
    return null;
  }

  return entry.code;
}

export async function deleteOtp(
  purpose: OtpPurpose,
  phoneNumber: string
): Promise<void> {
  otpStore.delete(getKey(phoneNumber, purpose));
}

export async function recordOtpAttempt(
  purpose: OtpPurpose,
  phoneNumber: string
): Promise<number> {
  const entry = otpStore.get(
    getKey(phoneNumber, purpose)
  );

  if (!entry) return 0;

  entry.attempts++;

  return entry.attempts;
}

export function hasExceededOtpAttempts(
  attempts: number
): boolean {
  return attempts > OTP_MAX_ATTEMPTS;
}

export async function deleteOtpAttempts(
  _purpose: OtpPurpose,
  _phoneNumber: string
): Promise<void> {
  // Attempt tracking is handled by the OTP entry.
}