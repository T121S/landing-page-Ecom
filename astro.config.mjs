import { defineConfig } from 'astro/config'
import tailwind from '@astrojs/tailwind'

// EDIT: ganti dengan domain final Anda setelah deploy ke Vercel
export default defineConfig({
  site: 'https://omnistock-landing.vercel.app',
  output: 'static',
  integrations: [
    tailwind({ applyBaseStyles: false })
  ],
  compressHTML: true
})