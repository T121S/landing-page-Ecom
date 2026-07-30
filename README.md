# OmniStock Landing Page

Landing page statik untuk **OmniStock** — SaaS Omnichannel Inventory Management.

Dibangun dengan **Astro** + **Tailwind CSS**. Output pure HTML/CSS (zero JS kecuali dark toggle). performa maksimal & SEO-friendly.

## Quick Start

```bash
# Install dependencies
npm install

# Dev server
npm run dev
# → http://localhost:4321

# Build untuk production
npm run build

# Preview hasil build
npm run preview
```

## Stack

- Astro 4 (static output)
- Tailwind CSS 3 (dark mode: class)
- Font: Inter (via @fontsource-variable, offline — no Google CDN)
- Zero client-side JS (kecuali ~30 baris untuk dark/light toggle)

## Struktur Project

```
omnistock-landing/
├── public/
│   ├── favicon.svg
│   └── og-image.svg
├── src/
│   ├── components/
│   │   ├── Header.astro         (navbar + theme toggle + CTA)
│   │   ├── Hero.astro           (headline + mockup dashboard visual)
│   │   ├── Logos.astro          (Shopee / Tokopedia / Lazada badges)
│   │   ├── Features.astro       (grid 6 feature cards)
│   │   ├── HowItWorks.astro     (3 step timeline)
│   │   ├── Pricing.astro        (3 tier: Free / Pro / Business)
│   │   ├── FAQ.astro            (accordion via <details>)
│   │   ├── CTA.astro            (call-to-action block)
│   │   └── Footer.astro         (links + copyright)
│   ├── layouts/
│   │   └── Layout.astro         (HTML head + SEO meta + theme script)
│   ├── pages/
│   │   └── index.astro          (compose semua section)
│   └── styles/
│       └── global.css           (Tailwind + custom utilities)
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

## Customization

### Ubah URL web app utama (CTA target)

Cari & ganti semua kemunculan:
```
https://ecom-sand-zeta.vercel.app
```
Ada di 4 file: `Header.astro`, `Footer.astro`, `Pricing.astro`, `CTA.astro`.

### Ubah domain landing (untuk SEO/sitemap)

Edit `astro.config.mjs`:
```js
site: 'https://your-domain.com'
```

### Ubah angka pricing

Edit `src/components/Pricing.astro` — array `plans`. Saat ini placeholder:
- Free: Rp0/bln, 1 toko, 50 SKU
- Pro: Rp149rb/bln, 3 toko, SKU tak terbatas
- Business: Rp499rb/bln, toko tak terbatas, API access

### Ubah copy FAQ

Edit `src/components/FAQ.astro` — array `faqs`.

### Tambah/ganti logo marketplace

Edit `src/components/Logos.astro` — array `marketplaces`. Saat ini pakai letter placeholder (S/T/L). Untuk logo asli, ganti dengan SVG inline atau `<img src="...">`.

## Deploy ke Vercel

### Opsi 1: Link repo (recommended)

```bash
# 1. Init git & push ke GitHub
git init
git add .
git commit -m "feat: initial landing page"
git remote add origin https://github.com/T121S/omnistock-landing.git
git push -u origin main

# 2. Buka vercel.com → New Project → Import repo
# 3. Framework: Astro (auto-detected)
# 4. Build command: npm run build
# 5. Output directory: dist
# 6. Deploy
```

### Opsi 2: Vercel CLI

```bash
npm i -g vercel
vercel        # preview deploy
vercel --prod # production deploy
```

## Dark/Light Toggle

Pakai vanilla JS snippet inline di `Layout.astro`:
- First load: ikut `prefers-color-scheme` OS
- Toggle: persist ke `localStorage`
- Tanpa FOUC (script jalan sebelum paint)
- Toggle button di Header (icon matahari/bulan)

## Checklist Setup Post-Deploy

- [ ] Update URL CTA di 4 file components → domain final
- [ ] Update `site` di `astro.config.mjs` → domain final
- [ ] Ganti angka pricing dengan angka final Anda
- [ ] Ganti placeholder letter Shopee/Tokopedia/Lazada dengan logo SVG asli (jika sudah siap)
- [ ] Update footer links (Tentang/Blog/Privasi/Syarat) dengan URL final
- [ ] Update email `hello@omnistock.id` & `sales@omnistock.id` dengan email Anda
- [ ] Update GitHub link di footer ke repo yang benar
- [ ] Update og-image dengan mockup lebih bagus jika perlu

## License

MIT — pakai bebas untuk kebutuhan OmniStock.