/**
 * OTP is disabled in demo mode.
 * No OTP codes are stored or verified here.
 */

export async function saveOtp(
  _type: "register" | "login",
  _phone: string,
  _code: string
): Promise<void> {}

export async function getOtp(
  _type: "register" | "login",
  _phone: string
): Promise<string | null> {
  return null;
}

export async function deleteOtp(
  _type: "register" | "login",
  _phone: string
): Promise<void> {}

export async function recordOtpAttempt(
  _purpose: "register" | "login",
  _phone: string
): Promise<number> {
  return 0;
}

export function hasExceededOtpAttempts(
  _attempts: number
): boolean {
  return false;
}

export async function deleteOtpAttempts(
  _purpose: "register" | "login",
  _phone: string
): Promise<void> {}
