<div align="center">

# Centre D'Auto Allard

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&pause=1000&color=3B82F6&center=true&vCenter=true&width=760&lines=Bilingual+Automotive+Business+Website;Next.js+%7C+TypeScript+%7C+React;Cloudflare+Pages+%7C+GitHub+Actions;67+Automated+Checks+%7C+Production+Deployed)](https://git.io/typing-svg)

A fast, accessible, bilingual website for a family-owned Montreal automotive service centre.

<br>

<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/xandemon/developer-icons@main/icons/typescript.svg" alt="TypeScript" width="52" height="52">
  &nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" alt="Next.js" width="52" height="52">
  &nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" alt="React" width="52" height="52">
  &nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/xandemon/developer-icons@main/icons/tailwindcss.svg" alt="Tailwind CSS" width="52" height="52">
  &nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/xandemon/developer-icons@main/icons/cloudflare.svg" alt="Cloudflare" width="52" height="52">
</p>

<p align="center">
  <strong>French + English</strong> &nbsp;|&nbsp;
  <strong>67 automated checks</strong> &nbsp;|&nbsp;
  <strong>CodeQL security scans</strong> &nbsp;|&nbsp;
  <strong>Cloudflare Pages deployed</strong>
</p>

<a href="https://centredautoallard.ca">
  <img src="docs/centre-auto-allard-btn.svg" alt="View Centre D'Auto Allard live site">
</a>

</div>

<br>

<div align="center">
  <img src="docs/demo.gif" alt="Centre D'Auto Allard website demo" width="42%">
</div>

<br>

## About

Centre D'Auto Allard is the production website for a family-owned automotive service centre in Montreal. It gives French and English speaking customers a clear, mobile-first way to explore services, call the garage, get directions, and find current business hours.

The site is statically generated with Next.js and served by Cloudflare Pages from its global edge network. GitHub Actions validates every change and CodeQL scans the source and workflows. Cloudflare Pages builds every push to `main` for production and gives every other branch its own preview deployment.

## Quality Highlights

- Mobile-first responsive design with dedicated desktop scaling.
- Semantic HTML and keyboard-accessible interactions, verified by automated accessibility scans on every route.
- Reduced-motion behavior for users who request it.
- Optimized static delivery with long-lived immutable asset caching.
- Localized search metadata across all public routes.
- Dedicated social preview imagery using the recommended Open Graph aspect ratio.
- Production monitoring through UptimeRobot and cookieless Cloudflare Web Analytics.

## Features

- **Bilingual experience:** complete French and English routes powered by `next-intl`.
- **Responsive design:** purpose-built layouts for mobile, tablet, desktop, and landscape displays.
- **Business conversion:** prominent phone, contact, service, and Google Maps actions.
- **Search visibility:** localized metadata, canonical URLs, `hreflang`, sitemap, robots directives, and `AutoRepair` JSON-LD.
- **Social sharing:** dedicated 1200×630 Open Graph image for Facebook, LinkedIn, Discord, and X.
- **Accessibility:** semantic landmarks, keyboard navigation, working skip links, visible focus states, localized labels, and reduced-motion support, enforced by automated `axe-core` scans in CI.
- **Motion design:** polished page transitions and interactions using Framer Motion.
- **Cookieless analytics:** Cloudflare Web Analytics measures traffic at the edge, so the site sets no cookies and needs no consent banner.
- **Resilience:** branded bilingual 404 served by Cloudflare Pages with a real 404 status, and localized error recovery.
- **Security headers:** CSP, HSTS, frame protection, MIME sniffing protection, and restrictive permissions policy.

## Architecture

```text
CentreAutoAllard/
├─ src/
│  ├─ app/                       Static App Router pages, metadata routes, errors
│  ├─ components/                Navigation, hero, language controls, motion primitives
│  ├─ config/                    Shared business and site configuration
│  ├─ i18n/                      Locale routing and next-intl request configuration
│  └─ lib/                       SEO, animation, and utility helpers
├─ messages/                     French and English translations
├─ public/                       Storefront and social-sharing assets
│  ├─ _headers                   Security headers and asset caching on Cloudflare Pages
│  └─ _redirects                 Root redirect to the default French locale
├─ docs/                         Demo media, quality evidence, and README assets
├─ e2e/                          Playwright route and accessibility (axe) tests
├─ .github/workflows/            CI and CodeQL security scans
└─ next.config.ts                Static export and localization configuration
```

<div align="center">
<pre>
┌─────────────────────────────────────────────────────────┐
│                     Customer Browser                    │
│            Responsive FR/EN UI, SEO metadata            │
└────────────────────────────┬────────────────────────────┘
                             │ HTTPS
┌────────────────────────────▼────────────────────────────┐
│                     Cloudflare Pages                    │
│    Global edge, TLS, DNS, security headers, redirects   │
└────────────────────────────┬────────────────────────────┘
                             │ Static files
┌────────────────────────────▼────────────────────────────┐
│                  Next.js Static Export                  │
│     Built by Cloudflare Pages on every push to main     │
└─────────────────────────────────────────────────────────┘
</pre>
</div>

## Tech Stack

| Area       | Stack                                     |
| ---------- | ----------------------------------------- |
| Frontend   | TypeScript, React 19, Next.js 16          |
| Styling    | Tailwind CSS, Framer Motion, Lucide React |
| DevOps     | GitHub Actions, Cloudflare Pages          |
| Testing    | Vitest, Playwright                        |
| Monitoring | UptimeRobot, Cloudflare Web Analytics     |

## Testing

| Suite                    |  Count | Coverage                                      |
| ------------------------ | -----: | --------------------------------------------- |
| Unit and component tests |     31 | 100% across the configured tested-logic scope |
| End-to-end checks        |     36 | Desktop and mobile Chromium                   |
| **Total**                | **67** | CI-enforced                                   |

End-to-end coverage includes automated accessibility scans. Every public route, plus the 404 page, is analysed with `axe-core` against WCAG 2.1 A/AA on desktop and mobile, and the suite asserts that the navigation stays outside the `main` landmark so the skip link resolves to real content. Accessibility regressions fail CI.

## CI/CD

| Workflow | File                             | Purpose                                                                    |
| -------- | -------------------------------- | -------------------------------------------------------------------------- |
| CI       | `.github/workflows/ci.yml`       | Format, typecheck, lint, coverage, build, Playwright E2E                   |
| Security | `.github/workflows/security.yml` | CodeQL (TypeScript + Actions), monthly rescan via `security-scheduled.yml` |

Every workflow declares a least-privilege `permissions` block, and every third-party action is pinned to a full commit SHA so a hijacked tag cannot inject code into the pipeline. CodeQL analyses the TypeScript source and the workflow definitions themselves, catching script injection in Actions.

Cloudflare Pages deploys through its GitHub integration. It runs `npm run build:pages`, which checks lint, types and unit tests before building the static export, so a failing check stops that deploy and the last good version stays live. Pages publishes `out/` and keeps every past deployment, so a release can be rolled back from the Cloudflare dashboard in one click.

## Production Engineering

- Static output keeps the runtime surface small: no app server, database, authentication, or private API.
- Cloudflare Pages serves the site from its edge network, so there is no origin server to patch or monitor.
- Security headers and the root redirect live in version-controlled `public/_headers` and `public/_redirects` files, checked by unit tests.
- Every deployment is tied to its commit, and every branch gets its own preview URL before it reaches production.
- UptimeRobot checks production availability every five minutes.

## Quality Gates

### Lighthouse

<div align="center">
  <img src="docs/screenshots/lighthouse.png" alt="Lighthouse scores: 99 performance and 100 accessibility, best practices, and SEO" width="100%">
</div>

**Desktop Lighthouse audit:** 99 Performance, 100 Accessibility, 100 Best Practices, and 100 SEO.

### Uptime Monitoring

<div align="center">
  <img src="docs/screenshots/uptime-robot.png" alt="UptimeRobot production availability monitor" width="100%">
</div>

**External monitoring:** UptimeRobot checks the production site every five minutes.

## License

Copyright © 2026 Centre D'Auto Allard. All rights reserved.

The source code, configuration, design assets, and documentation are available for viewing only. See the [license](LICENSE) for the complete terms.
