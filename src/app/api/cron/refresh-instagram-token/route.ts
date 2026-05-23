import { NextRequest, NextResponse } from 'next/server';
import {
  getInstagramToken,
  saveInstagramToken,
  getTokenExpiresAt,
} from '@/lib/instagram-token';

// Refrescamos cuando al token le quedan menos de estos días de vida
const REFRESH_THRESHOLD_DAYS = 10;

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  // 1. VERIFICAR SECRETO
  const authHeader = request.headers.get('authorization');
  if (
    !process.env.CRON_SECRET ||
    authHeader !== `Bearer ${process.env.CRON_SECRET}`
  ) {
    console.warn('[cron] Acceso no autorizado');
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // 2. OBTENER TOKEN ACTUAL
  const currentToken = await getInstagramToken();
  if (!currentToken) {
    console.error('[INSTAGRAM_TOKEN_ALERT] No hay token disponible');
    return NextResponse.json(
      { ok: false, error: 'No token available' },
      { status: 500 },
    );
  }

  // 3. CHEQUEO DE SALUD (monitoreo diario)
  let tokenIsHealthy = false;
  try {
    const checkRes = await fetch(
      `https://graph.instagram.com/me?fields=id,username&access_token=${currentToken}`,
    );
    tokenIsHealthy = checkRes.ok;
    if (!checkRes.ok) {
      const body = await checkRes.text();
      console.error('[INSTAGRAM_TOKEN_ALERT] Token inválido:', {
        status: checkRes.status,
        body,
      });
    }
  } catch (error) {
    console.error('[INSTAGRAM_TOKEN_ALERT] Error en chequeo de salud:', error);
  }

  // 4. DECIDIR SI REFRESCAR
  const expiresAt = await getTokenExpiresAt();
  const now = Date.now();

  // Días hasta expirar. Si Redis está vacío (null), forzamos refresh
  // para inicializar el dato con el expires_in real de Meta.
  const daysRemaining =
    expiresAt !== null
      ? (expiresAt - now) / (1000 * 60 * 60 * 24)
      : -1; // -1 fuerza el refresh inicial

  const needsInit = expiresAt === null;
  const shouldRefresh =
    tokenIsHealthy && (needsInit || daysRemaining < REFRESH_THRESHOLD_DAYS);

  if (!shouldRefresh) {
    return NextResponse.json({
      ok: true,
      action: 'none',
      tokenIsHealthy,
      daysRemaining: Math.round(daysRemaining),
      message: tokenIsHealthy
        ? `Token sano, ~${Math.round(daysRemaining)} días restantes.`
        : 'Token NO sano. Requiere regeneración manual.',
    });
  }

  // 5. REFRESCAR CONTRA META
  try {
    const refreshRes = await fetch(
      `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${currentToken}`,
    );

    if (!refreshRes.ok) {
      const body = await refreshRes.text();
      console.error('[INSTAGRAM_TOKEN_ALERT] Falló el refresh:', {
        status: refreshRes.status,
        body,
      });
      return NextResponse.json(
        { ok: false, action: 'refresh_failed' },
        { status: 500 },
      );
    }

    const data = await refreshRes.json();
    // Guardamos el token nuevo CON su expiración real reportada por Meta
    await saveInstagramToken(data.access_token, data.expires_in);

    const newDays = Math.round(data.expires_in / (60 * 60 * 24));
    console.log(
      `[cron] Token refrescado. Nueva expiración: ~${newDays} días.`,
    );

    return NextResponse.json({
      ok: true,
      action: needsInit ? 'initialized' : 'refreshed',
      message: `Token refrescado, ~${newDays} días de vida.`,
      expiresInDays: newDays,
    });
  } catch (error) {
    console.error('[INSTAGRAM_TOKEN_ALERT] Error en refresh:', error);
    return NextResponse.json(
      { ok: false, action: 'refresh_error' },
      { status: 500 },
    );
  }
}