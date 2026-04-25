# Technical Architecture - Web Monetization Engine

## 1. Core Stack
- **Frontend**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **CMS**: Sanity.io
- **Hosting**: Cloudflare Pages
- **Edge Runtime**: Cloudflare Workers / Pages Functions

## 2. Performance Strategy
- **TTFB Optimization**: Utilizing Cloudflare Edge Cache and Argo Smart Routing.
- **Rendering**: ISR (Incremental Static Regeneration) via Sanity Webhooks to ensure content is fresh but served from cache.
- **Asset Delivery**: Optimized images and fonts via Cloudflare's edge network.

## 3. Monetization Integration
- **Ad-Slots**: Dynamic placement based on Content Pillar categories.
- **Lead Magnets**: Interactive React components (CPM Calculator) integrated into the page flow.
- **Conversion Path**: Landing Page $\rightarrow$ Calculator $\rightarrow$ Exit Intent Modal $\rightarrow$ Email Capture.
