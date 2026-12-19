/**
 * Rate limiting is disabled in demo mode.
 */

export interface RateLimitResult {
  allowed: boolean;
  count: number;
  remaining: number;
  retryAfterSeconds: number;
}

function createAllowedResult(): RateLimitResult {
  return {
    allowed: true,
    count: 0,
    remaining: Number.MAX_SAFE_INTEGER,
    retryAfterSeconds: 0,
  };
}

export async function checkRegisterRateLimit(
  _ip: string
): Promise<RateLimitResult> {
  return createAllowedResult();
}

export async function checkLoginRateLimit(
  _ip: string
): Promise<RateLimitResult> {
  return createAllowedResult();
}

export async function checkVerifyRateLimit(
  _ip: string
): Promise<RateLimitResult> {
  return createAllowedResult();
}

export async function checkOtpResendRateLimit(
  _phone: string
): Promise<RateLimitResult> {
  return createAllowedResult();
}