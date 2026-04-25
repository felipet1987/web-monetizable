# WAF Security Policy

## 1. Global Rules
- **SSL/TLS**: Full (Strict)
- **HTTP/3**: Enabled
- **Bot Fight Mode**: Enabled (Aggressive)

## 2. Custom Firewall Rules
- **Rate Limiting**: 100 requests per 10 seconds per IP for `/api` endpoints.
- **Geo-Blocking**: Block high-risk regions not aligned with target CPM niches.
- **Attack Prevention**: Block SQLi and XSS patterns globally.
