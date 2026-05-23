import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv();

const TOKEN_KEY = 'instagram:access_token';
const TOKEN_EXPIRES_AT_KEY = 'instagram:token_expires_at';

/**
 * Obtiene el token de acceso de Instagram.
 * Prioridad: Redis → fallback a env var (seed inicial).
 */
export async function getInstagramToken(): Promise<string | null> {
  try {
    const tokenFromRedis = await redis.get<string>(TOKEN_KEY);
    if (tokenFromRedis) {
      return tokenFromRedis;
    }
  } catch (error) {
    console.error('[instagram-token] Error leyendo de Redis:', error);
  }

  return process.env.INSTAGRAM_ACCESS_TOKEN ?? null;
}

/**
 * Guarda un token nuevo en Redis junto con su fecha de expiración real.
 * @param token El token de acceso
 * @param expiresInSeconds Segundos hasta expirar (el expires_in que devuelve Meta)
 */
export async function saveInstagramToken(
  token: string,
  expiresInSeconds: number,
): Promise<void> {
  const expiresAt = Date.now() + expiresInSeconds * 1000;
  await redis.set(TOKEN_KEY, token);
  await redis.set(TOKEN_EXPIRES_AT_KEY, expiresAt);
}

/**
 * Devuelve el timestamp (ms) de cuándo expira el token según Meta,
 * o null si Redis no tiene el dato (no inicializado todavía).
 */
export async function getTokenExpiresAt(): Promise<number | null> {
  try {
    return await redis.get<number>(TOKEN_EXPIRES_AT_KEY);
  } catch (error) {
    console.error('[instagram-token] Error leyendo expiración:', error);
    return null;
  }
}