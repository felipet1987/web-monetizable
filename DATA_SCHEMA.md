# Data Schema & Tracking API Design

## 1. Sanity.io Schema (Article Pillar)
- `title`: String (SEO Optimized)
- `slug`: Slug (URL friendly)
- `category`: String (Niche Category)
- `body`: Portable Text (Rich Text Content)
- `metaDescription`: String
- `publishedAt`: DateTime

## 2. Tracking Entities
- **Leads**: `email`, `capturedAt`, `experimentGroup` (A/B Test ID).
- **Events**: `calc_start`, `calc_complete`, `popup_closed`, `email_submitted`.

## 3. API Endpoints (Planned)
- `POST /api/leads`: Captures email and experiment group.
- `POST /api/events`: Logs user interaction events for conversion analysis.
