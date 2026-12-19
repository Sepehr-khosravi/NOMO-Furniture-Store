/**
 * Redis is completely disabled in demo mode.
 * No connection, no storage, no environment variables.
 */

const redis = {
  async get(): Promise<null> {
    return null;
  },

  async set(): Promise<"OK"> {
    return "OK";
  },

  async del(): Promise<number> {
    return 0;
  },

  async exists(): Promise<number> {
    return 0;
  },

  async incr(): Promise<number> {
    return 0;
  },

  async expire(): Promise<number> {
    return 0;
  },

  async ttl(): Promise<number> {
    return -1;
  },

  async ping(): Promise<"PONG"> {
    return "PONG";
  },

  async quit(): Promise<"OK"> {
    return "OK";
  },

  async disconnect(): Promise<void> {},
};

export async function getRedis() {
  return redis;
}

export { redis };
export default redis;
