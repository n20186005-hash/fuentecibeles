import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// ÚNICO PUNTO DE CONFIGURACIÓN DEL DOMINIO.
// Dejar vacío permite construir el proyecto sin dominio.
const SITE = 'https://fuentecibeles.com';

export default defineConfig({
  site: SITE || undefined,
  output: 'server',
  adapter: cloudflare({ configPath: './wrangler.jsonc' }),
  integrations: SITE ? [sitemap({filter: page => !new URL(page).pathname.startsWith('/404')})] : [],
  vite: {
    plugins: [tailwindcss()]
  }
});
