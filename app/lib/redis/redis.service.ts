/**
 * Redis service disabled for demo mode.
 * All operations are no-op.
 */

export async function setRedisValue(
  _key: string,
  _value: string,
  _ttlSeconds?: number
): Promise<void> {}

export async function getRedisValue(
  _key: string
): Promise<string | null> {
  return null;
}

export async function deleteRedisValue(
  _key: string
): Promise<number> {
  return 0;
}

export async function incrementRedisValue(
  _key: string,
  _ttlSeconds?: number
): Promise<number> {
  return 0;
}

export async function getRedisTTL(
  _key: string
): Promise<number> {
  return -1;
}