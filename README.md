# XP-Tech Platform: XperienceTechCommunity

> **"Where Tech Meets People"** | **"Connect. Build. Grow."** | **"Chennai-Rooted. Globally Growing."**

Welcome to the official web platform repository for **XP-Tech (XperienceTechCommunity)** — a global tech community for students, founders, professionals, and startups.

---

## 🚀 Key Features & Pages

1. **Home (`/`)**: High-impact hero with official XP-Tech interlocking arrow logo, community metrics ticker, Four Pillars ("Why XP-Tech": People, Learning, Opportunities, Growth), What We Do preview, Founders spotlight, and live social channels.
2. **About (`/about`)**: The Chennai-to-Global narrative, collective vision, community values, and 2026–2028 roadmap.
3. **What We Do (`/what-we-do`)**: Full interactive directory of all **14 Core Initiatives** from the official community profile.
4. **Team (`/team`)**: Founder profiles for **Febin Prince** (Creative Designer & Co-Founder) and **Sriram V** (AI/ML Engineer & Co-Founder), community leads, and volunteer organizer application.
5. **Events & Meetups (`/events`)**: Dynamic events catalog, category tabs (Meetups, Workshops, Hackathons, AMAs), calendar `.ics` download, and interactive RSVP modal with remaining spots calculation.
6. **Opportunities Board (`/opportunities`)**: Jobs, internships, freelance gigs, and co-founder matchmaking with search, remote-only toggle, and community posting modal.
7. **Join Community (`/join`)**: Interactive onboarding wizard with role selection (Student, Founder, Tech Pro, Startup Team), interests picker, and automated welcome email logging.
8. **Blog & Tech Updates (`/blog`)**: CMS-driven technical breakdowns (Applied AI, System Design, Community Stories) with read times and author details.
9. **Contact (`/contact`)**: Secure inquiry form wired to `xperttech.us@gmail.com` with anti-bot honeypots, rate limits, and official LinkedIn/Instagram links.
10. **Admin Command Center (`/admin`)**: Role-gated dashboard with live KPIs, events management, opportunities review, RSVP attendee directory, and contact submissions.

---

## 🎨 Brand Design Tokens

- **Primary Gradient**: `#FF6B35` (Orange) &rarr; `#EC1E79` (Pink/Magenta) &rarr; `#5B2A86` (Deep Purple)
- **Light Mode Background**: Warm Cream (`#FDF6EC` / `#FAF3E8`), never cold stark white
- **Dark Mode Background**: Deep Indigo / Purple (`#1A0F2E`)
- **Headings**: Deep Purple Navy (`#2B1A4A`) in light mode; Warm Ivory (`#FAF3E8`) in dark mode
- **Accent CTAs**: Sunset orange-pink gradient with soft hover glow (`shadow-xp-glow`)

---

## 🛡️ Enterprise Architecture & Security

- **OWASP Top 10 Protections**: Strict Zod schemas on every route, XSS input sanitization, and parameterized access.
- **Enterprise Security Headers**: HSTS (Strict-Transport-Security), Content-Security-Policy (CSP), X-Frame-Options: DENY, X-Content-Type-Options: nosniff.
- **Token-Bucket Rate Limiter**: IP-based rate limiting with HTTP 429 and `Retry-After` headers.
- **Health & Monitoring**: Active `/api/health` endpoint reporting uptime, service statuses, and memory usage.
- **Containerization**: Multi-stage `Dockerfile` and `docker-compose.yml` (App + PostgreSQL + Redis).

---

## 💻 Quickstart & Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# -> Accessible on http://localhost:3000

# Typecheck and build for production
npm run typecheck
npm run build

# Start production server
npm start

# Run load test simulation
npm run load-test
```

---

## 🌐 Official Channels & Inquiries

- **Website**: https://xp-tech.community
- **Official Inquiries Email**: [xperttech.us@gmail.com](mailto:xperttech.us@gmail.com)
- **Instagram**: [@xperiencetechcommunity](https://www.instagram.com/xperiencetechcommunity/)
- **LinkedIn**: [linkedin.com/in/xperiencetech-community](https://www.linkedin.com/in/xperiencetech-community/)
