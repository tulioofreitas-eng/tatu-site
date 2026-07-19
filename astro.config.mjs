import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  adapter: vercel(),
  // Sem domínio próprio ainda — troca quando decidirem.
  site: 'https://tatu-site.example.vercel.app',
});
