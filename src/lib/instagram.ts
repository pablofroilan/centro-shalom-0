import { InstagramPost } from '@/types/instagram';
import { mockInstagramPosts } from './instagram-mock';

// Usa mocks solo si no hay credenciales configuradas
const USE_MOCK_DATA =
  !process.env.INSTAGRAM_ACCESS_TOKEN || !process.env.INSTAGRAM_USER_ID;

// Funcion para obtener los posts más recientes de Instagram, cuando se obtenga el token de acceso hace fetch a Graph API de Instagram, pero por ahora devuelve datos mock
export async function getInstagramPosts(
  limit: number = 6,
): Promise<InstagramPost[]> {
  if (USE_MOCK_DATA) {
    // Simula un retraso de red
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockInstagramPosts.slice(0, limit);
  }
  // Aquí iría la lógica para obtener los datos reales de Instagram
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  const userId = process.env.INSTAGRAM_USER_ID;

  if (!accessToken || !userId) {
    console.warn('Instagram access token o user ID no configurados.');
    return mockInstagramPosts.slice(0, limit); // Devuelve mock como fallback
  }

  const fields =
    'id,media_type,media_url,permalink,thumbnail_url,caption,timestamp,children{media_type,media_url,thumbnail_url}';
  const url = `https://graph.instagram.com/${userId}/media?fields=${fields}&access_token=${accessToken}&limit=${limit}`;

  try {
    const response = await fetch(url, {
      // Cachear la respuesta por 60 minutos, para no quemar el limit rate
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      console.error('Error fetching Instagram posts:', response.statusText);
      console.error('user:', userId);
    }

    const data = await response.json();
    return data.data as InstagramPost[];
  } catch (error) {
    console.error('Error fetching Instagram posts:', error);
    // En caso de error, devuelve datos mock como fallback
    return mockInstagramPosts.slice(0, limit);
  }
}
