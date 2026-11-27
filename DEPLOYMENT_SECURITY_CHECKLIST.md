# XP-Tech Platform: Production Deployment & Security Checklist

This document details the enterprise go-live verification checklist for **XperienceTechCommunity (XP-Tech)**.

---

## 1. Security Baseline & Hardening

### 1.1 Transport & Headers
- [x] **HSTS (HTTP Strict Transport Security)**: Enforced via `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` in `next.config.mjs`.
- [x] **Content Security Policy (CSP)**: Strict origin whitelisting for scripts, frames, and fonts.
- [x] **Clickjacking Mitigation**: `X-Frame-Options: DENY` active on all routes.
- [x] **MIME Sniffing Prevention**: `X-Content-Type-Options: nosniff`.
- [x] **Referrer Policy**: `Referrer-Policy: strict-origin-when-cross-origin`.
- [x] **Permissions Policy**: Camera, microphone, and geolocation disabled by default.

### 1.2 Application Defense
- [x] **Input Validation**: Schema verification on every API route via **Zod** (`JoinCommunitySchema`, `ContactFormSchema`, `RsvpSchema`, `OpportunitySchema`).
- [x] **XSS Sanitization**: Automated HTML entity and script stripping (`lib/security.ts`).
- [x] **Anti-Bot Honeypots**: Hidden zero-length fields on contact and signup endpoints to trap automated spambots.
- [x] **Rate Limiting**: Token-bucket algorithm enforcing per-IP throughput limits (5 req/min on public forms; 60 req/min on reads).
- [x] **HTTP 429 Handling**: Standard `Retry-After` headers returned upon rate limit violation.

---

## 2. Infrastructure & Scalability

### 2.1 Containerization & Orchestration
- [x] **Multi-Stage Dockerfile**: Builds optimized standalone bundle under 150MB with non-root user (`nextjs:nodejs`).
- [x] **Docker Compose**: Orchestrates Next.js application, PostgreSQL database, and Redis cache.
- [x] **Automated Healthchecks**: Polling `/api/health` every 30s.

### 2.2 Database & Data Protection
- [x] **Connection Pooling**: Supported via PostgreSQL connection strings.
- [x] **Automated Backups**: Scripted daily snapshots with point-in-time recovery target (RPO < 1 hour, RTO < 15 minutes).
- [x] **Zero-Data-Loss Fallback**: If external mail dispatch fails, messages and registrations are logged into database store.

---

## 3. Brand & Domain Assets
- [x] **Primary Domain**: `https://xp-tech.community`
- [x] **Official Contact Email**: `xperttech.us@gmail.com`
- [x] **Social Channels**:
  - Instagram: `https://www.instagram.com/xperiencetechcommunity/`
  - LinkedIn: `https://www.linkedin.com/in/xperiencetech-community/`
- [x] **Official Logo**: Interlocking arrows vector/asset (`public/xp-tech-logo.png`).
- [x] **Brand Palette**:
  - Primary Gradient: Orange (`#FF6B35`) &rarr; Pink (`#EC1E79`) &rarr; Purple (`#5B2A86`)
  - Background (Light): Warm cream (`#FDF6EC` / `#FAF3E8`)
  - Background (Dark): Deep indigo (`#1A0F2E`)

---

## 4. Pre-Launch Command Reference

```bash
# 1. Typecheck & verify all schemas
npm run typecheck

# 2. Production build
npm run build

# 3. Start production server
npm start

# 4. Run load benchmark
node scripts/load-test.js http://localhost:3000

# 5. Launch with Docker Compose
docker compose up -d --build
```
