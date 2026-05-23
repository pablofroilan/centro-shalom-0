import { InstagramPost } from '@/types/instagram';
import { mockInstagramPosts } from './instagram-mock';
import { getInstagramToken } from './instagram-token';

// Funcion para obtener los posts más recientes de Instagram.
// El token ahora viene de Redis (con fallback a env var) vía getInstagramToken.
export async function getInstagramPosts(
  limit: number = 6,
): Promise<InstagramPost[]> {
  // El user ID no es secreto y no cambia, así que sigue en env var
  const userId = process.env.INSTAGRAM_USER_ID;
  // El token puede venir de Redis (refrescado por el cron) o de la env var
  const accessToken = await getInstagramToken();

  // Si falta cualquiera de los dos, usamos mocks como fallback
  if (!accessToken || !userId) {
    console.warn(
      '[instagram] Token o user ID no disponibles, usando datos mock.',
    );
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockInstagramPosts.slice(0, limit);
  }

  const fields =
    'id,media_type,media_url,permalink,thumbnail_url,caption,timestamp,children{media_type,media_url,thumbnail_url}';
  const url = `https://graph.instagram.com/${userId}/media?fields=${fields}&access_token=${accessToken}&limit=${limit}`;

  try {
    const response = await fetch(url, {
      // Cachear la respuesta por 60 minutos, para no quemar el rate limit
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      // Capturamos el cuerpo del error de Meta para diagnóstico
      let errorBody = '';
      try {
        errorBody = await response.text();
      } catch {
        errorBody = '(sin body)';
      }

      // Prefijo distintivo para poder filtrar en los logs de Vercel
      console.error('[INSTAGRAM_TOKEN_ALERT] Error al obtener posts:', {
        status: response.status,
        statusText: response.statusText,
        body: errorBody,
      });

      // Fallback a mocks para que el sitio no se rompa
      return mockInstagramPosts.slice(0, limit);
    }

    const data = await response.json();
    return data.data as InstagramPost[];
  } catch (error) {
    console.error('[INSTAGRAM_TOKEN_ALERT] Error de red:', error);
    return mockInstagramPosts.slice(0, limit);
  }
}