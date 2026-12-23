import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// SITE_URL is used for canonical/social tags, robots.txt and sitemap.xml (generated at build time).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const site = (env.VITE_SITE_URL || 'https://yk-web-solutions.pages.dev').replace(/\/+$/, '')
  return {
    plugins: [react(), {
      name: 'site-url',
      transformIndexHtml: html => html.replaceAll('__SITE_URL__', site),
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${site}/sitemap.xml\n` })
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc></url></urlset>\n` })
      },
    }],
    build: { chunkSizeWarningLimit: 1100, rollupOptions: { output: { manualChunks: { three: ['three', '@react-three/fiber', '@react-three/drei'] } } } },
  }
})
