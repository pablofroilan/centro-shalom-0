// En producción, Vercel proporciona el dominio estable del proyecto.
// NEXT_PUBLIC_SITE_URL permite usar el dominio definitivo cuando esté disponible.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (productionHost ? `https://${productionHost}` : 'http://localhost:3000')
).replace(/\/+$/, '');
