# softly. — Everyday Skincare Storefront

A responsive, static direct-to-consumer skincare storefront built with React, Vite, TypeScript, Tailwind CSS, React Router, and Motion.

## Features

- **Home**: Editorial split hero, category showcase, brand philosophy banner, trust strip, best-sellers grid, beauty journal highlight, and newsletter signup.
- **Shop**: 12 curated skincare products across Cleansers, Serums, Moisturizers, Lip Care, and SPF with category filtering, live search, wishlist filtering, and sorting.
- **Product Detail**: Multi-view gallery, dynamic size selector with INR (`₹`) pricing, full ingredient breakdown, step-by-step usage guide, and related recommendations.
- **Editorial & Utility Pages**: About & Sustainability, Beauty Journal with full article reader, Rewards program, Privacy, Terms, and validated Contact form.
- **Persistent Cart & Wishlist**: React Context synced with `localStorage`, slide-over cart drawer with quantity controls, free-shipping meter, and mock checkout receipt.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
```

This outputs the static production bundle into `dist/`.

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Vite settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. The included `vercel.json` configures SPA rewrites so all client-side routes resolve cleanly to `/index.html`.
