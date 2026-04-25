# Cloudflare Edge Configuration

## 1. Argo Smart Routing
- **Status**: Enabled.
- **Goal**: Minimize TTFB by routing traffic via the fastest network path.

## 2. Cache Reserve
- **Status**: Enabled.
- **Goal**: Persist cached content at the edge even after TTL expires to avoid origin hits.

## 3. Edge TTL
- **Siting**: 1 Hour for static assets.
- **Purge Strategy**: Webhook-based purge from Sanity.io upon content update.
