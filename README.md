# Fabulous Hajja Enterprise Website

A premium product-showcase website for Fabulous Hajja Enterprise, an Abuja-based multiproduct business serving customers across Nigeria.

## Features

- Premium, mobile-first responsive design
- Product collection with client-side category filtering
- Product-specific WhatsApp enquiry links
- Sticky desktop and mobile navigation
- Local, optimized product images
- Technical SEO, Open Graph metadata and Store/LocalBusiness JSON-LD
- Dynamic `robots.txt` and `sitemap.xml`
- Accessible semantic markup and reduced-motion support
- Vercel-ready Next.js App Router architecture

## Technology

- Next.js 16
- React 19
- TypeScript
- CSS Modules-free global design system with no runtime styling dependency

## Local setup

1. Install Node.js 20.9 or newer.
2. Copy the environment template:

   ```bash
   cp .env.example .env.local
   ```

3. Set `NEXT_PUBLIC_SITE_URL` to `http://localhost:3000`.
4. Install dependencies and start development:

   ```bash
   npm install
   npm run dev
   ```

5. Open `http://localhost:3000`.

## Production validation

Run all project checks before deployment:

```bash
npm run lint
npm run typecheck
npm run build
```

Preview the production server locally:

```bash
npm run start
```

## Deploying to Vercel

1. Import the GitHub repository into Vercel.
2. Keep the detected framework preset as **Next.js**.
3. Deploy once to receive the production domain.
4. In **Project Settings → Environment Variables**, add:

   ```text
   NEXT_PUBLIC_SITE_URL=https://your-production-domain.com
   ```

5. Apply it to Production, Preview and Development as needed.
6. Redeploy so canonical URLs, metadata, `robots.txt`, `sitemap.xml` and JSON-LD use the final domain.

No additional build configuration is required.

## Business contact

- **Business:** Fabulous Hajja Enterprise
- **Address:** No. 21 Ahmed Ibrahim Lawan Crescent, off Ameyo Adadevoh Way, Jahi, Abuja, Nigeria
- **Phone / WhatsApp:** 08068302289
- **Email:** hauwafabulously@gmail.com
- **Delivery:** Nationwide across Nigeria

## Compliance reminder

The NAFDAC and CAC fields intentionally display verification placeholders. Replace them only with officially verified numbers before making any registration or approval claim.
