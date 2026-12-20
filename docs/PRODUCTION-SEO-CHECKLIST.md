# Production-Ready + SEO Checklist and Agent Prompt

Site: `https://devworksai.io` (Vite + React 19 SPA on GitHub Pages; routes `/`, `/web`, `/pharma`; optional Cloudflare Worker chat).
Business type: boutique B2B consultancy (AI-first engineering, systems integration, AI for pharmacovigilance).

## Current state (code review 2026-12-20)

Reviewed against merged commit `246179f`. The current environment could not resolve `devworksai.io`, so the live site's HTTP responses and DNS are not verified here.

The branch work in progress is noted below; anything not marked implemented remains a gap. Confirm the deployed build after merge.

| Finding | Impact |
|---------|--------|
| **Implemented on `feature/tweaks-minor`:** route-specific title, description, canonical, and OG/Twitter metadata are rendered into each static route. | Verify production output after merge. |
| **Implemented on `feature/tweaks-minor`:** `/`, `/web`, and `/pharma` are prerendered with content in the HTML and hydrated by React. | Verify each built route without JavaScript and after deployment. |
| **Implemented on `feature/tweaks-minor`:** `/web/index.html`, `/pharma/index.html`, and `404.html` are generated; the query-string redirect is removed. | Verify GitHub Pages returns 200 for routes and HTTP 404 for unknown paths. |
| **Implemented on `feature/tweaks-minor`:** unknown routes render a helpful NotFound page rather than redirecting home. | Confirm live 404 status and content after deployment. |
| **Implemented on `feature/tweaks-minor`:** Organization, WebSite, Service, and BreadcrumbList JSON-LD are emitted from route metadata. | Validate schemas with Google and schema.org tools after deployment; review claims. |
| No privacy/terms pages, no analytics, no consent handling. | Trust and compliance. |
| Sitemap routes are now generated from route metadata, but there is no `lastmod`; all pages still share one OG image and `twitter:site` is unset. | Minor; do not emit inaccurate modification dates or invented social handles. |
| `robots.txt` is fine but has no AI-crawler policy decision. | Business decision. |
| Public pages are now prerendered and `llms.txt` summarizes the site; `llms.txt` is an informal discovery convention, not a permission or access-control protocol. | Confirm crawler policy separately for search/retrieval and model training. |
| The pharma chat remains a browser demo protected by Turnstile and quotas; there is no public agent API. | Do not weaken abuse controls. Consider a separate, documented, scoped read-only interface only if agent interaction becomes a product requirement. |
| GitHub Pages cannot set response headers (CSP, HSTS preload, X-Frame-Options, cache). | Needs a CDN in front (Cloudflare) or a meta-tag fallback. |
| Pre-fix scan found 5 high + 1 critical site advisory and 3 high + 2 moderate Worker advisories. Compatible `npm audit fix` updates have since reported zero; rerun audits/builds to verify. | Security hygiene. |

---

## Part 1: Paste-ready prompt for a new agent chat

Copy everything inside the block into a new chat in this repo.

```text
You are working in the repo devworksai-site (Vite 8, React 19, TypeScript, Tailwind v4, react-router 7, GitHub Pages at https://devworksai.io, with an optional Cloudflare Worker in /worker). Use Node 20 (`nvm use 20`). Read docs/HUMAN-TODO.md and docs/PRODUCTION-SEO-CHECKLIST.md first. Do not touch secrets, never commit keys, and do not change the worker's security behaviour.

GOAL: make the site production-ready with professional, structural SEO for a boutique B2B consultancy (AI-first engineering + AI for pharmacovigilance). Work in small verified steps, run `npm run lint && npm run build` after each, and commit each step separately on a feature branch. Report any item that needs a human (accounts, IDs, legal text) instead of inventing values. Never ship placeholder values in HTML; list them in the final report instead.

PHASE 1 - Make every route a real, crawlable page
1. Add static prerendering so each route (/, /web, /pharma, /privacy, /terms, /404) builds to its own HTML file with full content in the markup (e.g. vite-react-ssg or a small prerender script using react-dom/server). Keep client hydration working.
2. Remove the 404.html redirect hack and the redirect script in index.html once real per-route files exist. Make GitHub Pages serve a real 404.html with HTTP 404 and a helpful page. Replace the catch-all <Navigate> with a NotFound page.
3. Verify with `curl -s <built file> | grep -i '<h1'` that content exists without JS.

PHASE 2 - Per-route metadata
4. Give each route a unique <title> (50-60 chars), meta description (140-160 chars), self-referencing canonical, og:title/description/url/image, twitter card tags, and `<html lang="en">`. Use React 19 native metadata or react-helmet-async. Remove the global canonical/OG from index.html so routes do not inherit the homepage's.
5. Generate route-specific OG images (1200x630) for /, /web, /pharma. Add alt text and width/height everywhere.
6. Add robots meta where needed (noindex on /404 only).

PHASE 3 - Structured data (JSON-LD, validate with Google Rich Results Test and schema.org validator)
7. Site-wide: Organization (name, legalName "DevWorks AI LLC", url, logo, email, sameAs [LinkedIn, GitHub]) and WebSite.
8. /web: ProfessionalService + Service entries for each offering. /pharma: Service (AI workflows for pharmacovigilance) and FAQPage if real FAQs are added.
9. BreadcrumbList on inner pages. Use only facts present on the page.

PHASE 4 - Content and information architecture
10. One H1 per page, logical H2/H3 outline, descriptive internal link text, no heading used for styling only.
11. Add content the site lacks for ranking and trust: a clear "What we do / Who it's for / How we work / Results" structure, FAQ sections (real questions), a visible contact path, a short About with real credentials, and /privacy and /terms (text supplied by a human; scaffold the pages and footer links).
12. Add a pharma-specific disclaimer block next to the demo: demo only, no PHI or patient data, not legal or regulatory advice.
13. Plan (do not auto-publish) a /insights section with 3 topic outlines targeting realistic queries: pharmacovigilance AI workflows, FDA/ICH inspection readiness, AI-assisted systems integration.

PHASE 5 - Technical SEO files
14. sitemap.xml with accurate lastmod per URL (generated at build). robots.txt with sitemap reference and an explicit decision on AI crawlers (GPTBot, ClaudeBot, Google-Extended, PerplexityBot) - ask me before blocking or allowing. Add /llms.txt summarizing the site for LLM crawlers.
15. site.webmanifest, favicon set (SVG + 32px PNG + apple-touch-icon 180), theme-color for light/dark.
16. Verify rel="noopener noreferrer" on external links, and add accessible names on icon-only links.

PHASE 6 - Performance and Core Web Vitals (targets: LCP < 2.5s, INP < 200ms, CLS < 0.1, Lighthouse >= 95 on all four categories, mobile)
17. Preload the critical font file, use font-display: swap, subset fonts to latin, remove unused font weights/families. Check that the three Fontsource families are all necessary.
18. Lazy-load the chat widget and the Turnstile script only when the demo section is visible. Code-split routes. Reserve space for images and the chat to avoid layout shift.
19. Serve images as AVIF/WebP with width/height; compress og-image and any hero art.
20. Respect prefers-reduced-motion in Reveal animations and prefers-color-scheme for the first paint.

PHASE 7 - Accessibility (also an SEO and legal factor)
21. Run axe/Lighthouse a11y. Fix contrast in both themes, focus-visible styles, skip-to-content link, landmark roles, keyboard-operable menu and theme toggle, aria-live for chat answers, and form/label associations.

PHASE 8 - Security and headers
22. Because GitHub Pages cannot set headers, recommend Cloudflare (proxy) in front OR equivalent <meta http-equiv> where valid. Document the recommended headers: Content-Security-Policy (allow challenges.cloudflare.com and the Worker origin only), Strict-Transport-Security, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options/frame-ancestors. Add /.well-known/security.txt.
23. Run `npm audit fix`, review the diff, rebuild, and confirm no behaviour change. Add Dependabot config (.github/dependabot.yml) for npm (root and /worker) and GitHub Actions.

PHASE 9 - CI/CD and quality gates
24. Update .github/workflows/deploy.yml: pass VITE_CHAT_API_URL and VITE_TURNSTILE_SITE_KEY from repository variables to the build; run lint + typecheck + build; add a post-build job that checks every built HTML file for title, description, canonical, h1, and valid JSON-LD; add Lighthouse CI with budgets; add a broken-link check.
25. Add a PR template and a short release note in README (how to deploy, how to roll back, how to disable the chat with CHAT_ENABLED=false).

PHASE 10 - Analytics and measurement
26. Add privacy-respecting analytics (ask me which provider and for the ID). Track CTA clicks (mailto, "Try the demo"), demo questions asked (count only, never content), and outbound social clicks. Add a consent banner only if the chosen provider requires it.

DELIVERABLE: a final report listing what changed per phase, before/after Lighthouse scores for each route, the output of the Rich Results Test for each schema type, and a list of remaining human-only tasks. Do not claim anything is verified unless you ran the command and saw the result.
```

---

## Part 2: Master checklist (tick as you go)

Legend: **[AI]** assistant can implement, **[H]** needs you.

### A. Indexability and crawling
- [ ] [AI] Each route prerendered to its own static HTML with real content
- [ ] [AI] Real 404 page returning HTTP 404; remove JS redirect hack; remove catch-all redirect
- [ ] [AI] Self-referencing canonical per page (no global canonical)
- [ ] [AI] `sitemap.xml` with correct `lastmod`, only canonical 200 URLs
- [ ] [AI] `robots.txt` with sitemap line; decision on AI crawlers; `/llms.txt`
- [ ] [H] Decide AI-crawler policy (allow for discoverability vs block for IP)
- [ ] [AI] One canonical host: apex `https://devworksai.io`; `www` 301 to apex (already true), HTTP to HTTPS (already true), no trailing-slash duplicates
- [ ] [H] Google Search Console (domain property via DNS TXT) and Bing Webmaster Tools; submit sitemap; request indexing
- [ ] [H] Check Search Console Coverage, Core Web Vitals, and Rich Results reports 1 and 4 weeks after launch

### B. On-page SEO
- [ ] [AI] Unique title (50 to 60 chars) and description (140 to 160 chars) per route, with the primary keyword up front
- [ ] [AI] One H1 per page, clean H2/H3 hierarchy, keywords used naturally
- [ ] [AI] Descriptive internal links between `/`, `/web`, `/pharma`, and policy pages; breadcrumb on inner pages
- [ ] [AI] Image alt text, explicit width/height, modern formats
- [ ] [AI] Route-specific OG/Twitter images (1200x630); `og:locale`, `twitter:site` (needs the handle)
- [ ] [H] Primary keyword map per page, for example `/pharma`: "pharmacovigilance AI", "inspection readiness FDA ICH"; `/web`: "AI-first software engineering consultancy", "systems integration"; `/`: brand + category
- [ ] [H] Write FAQ answers and proof content (these cannot be invented)

### C. Structured data
- [ ] [AI] Organization + WebSite (site-wide)
- [ ] [AI] ProfessionalService/Service per offering
- [ ] [AI] FAQPage (only with real FAQs), BreadcrumbList
- [ ] [AI] Optional: Person (founder) with `sameAs`
- [ ] [AI] Validate in Rich Results Test and validator.schema.org; add the check to CI

### D. Content and trust (E-E-A-T)
- [ ] [H] Real founder bio, credentials, headshot
- [ ] [H] Case studies or anonymized outcomes you are allowed to publish; testimonials with written permission
- [ ] [H] Legal name, address or service area, phone (if desired), consistent NAP across LinkedIn, GitHub, Google Business Profile
- [ ] [H] Privacy policy and terms text; [AI] scaffold pages and footer links
- [ ] [AI] Demo disclaimer (no PHI, not legal/regulatory advice) beside the chat
- [ ] [H] QA/regulatory review of pharma claims and citations
- [ ] [H] Publish 3+ useful articles (insights) targeting real queries; [AI] provide outlines and the `/insights` scaffold

### E. Performance (Core Web Vitals)
- [ ] [AI] Lighthouse mobile >= 95 (Performance, Accessibility, Best Practices, SEO) on every route
- [ ] [AI] LCP < 2.5s, INP < 200ms, CLS < 0.1 measured with Lighthouse CI, later with CrUX/Search Console
- [ ] [AI] Preload critical font, subset fonts, drop unused families/weights
- [ ] [AI] Lazy-load chat + Turnstile only when needed; route-level code splitting
- [ ] [AI] Cache policy (via Cloudflare if proxied) and compressed assets
- [ ] [AI] Respect `prefers-reduced-motion`

### F. Accessibility
- [ ] [AI] WCAG 2.2 AA contrast in light and dark; skip link; landmarks; focus states; keyboard nav; aria-live for chat; labels
- [ ] [AI] axe-core clean in CI

### G. Security and privacy
- [ ] [H] Put Cloudflare in front of the domain (DNS move) if you want response headers, WAF, and rate limiting; keep all Mailgun MX/SPF/DKIM/DMARC records intact when moving DNS
- [ ] [AI] CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame-ancestors documented/applied
- [ ] [AI] `/.well-known/security.txt`
- [ ] [AI] `npm audit fix`, Dependabot for root, `/worker`, and Actions
- [ ] [H] 2FA on GitHub, Cloudflare, Anthropic, Squarespace; branch protection on `main`; secret scanning on
- [ ] [H] Anthropic spend cap + alerts; rotate key on a schedule
- [ ] [AI] Cookie/consent handling only if the analytics provider needs it

### H. Branding and assets
- [ ] [AI] Favicon set (SVG, 32px PNG, 180px apple-touch), `site.webmanifest`, theme-color light/dark
- [ ] [H] Review the logo, OG image, and brand consistency across LinkedIn and GitHub (same name, logo, tagline)

### I. Off-site and local presence
- [ ] [H] LinkedIn company page complete (about, logo, banner, website, specialties, regular posts)
- [ ] [H] GitHub org profile README linking to the site
- [ ] [H] Google Business Profile (if eligible)
- [ ] [H] Listings: Clutch, GoodFirms, relevant pharma/PV communities and directories; guest posts and backlinks from relevant industry sites
- [ ] [H] Consistent email signature and links to the site

### J. Analytics and monitoring
- [ ] [H] Choose analytics provider and create the property; [AI] install and wire events (CTA clicks, demo starts; never log question text)
- [ ] [H] Uptime monitor for `/` and the Worker; Search Console email alerts on
- [ ] [AI] Lighthouse CI + link checker + structured-data validation in the deploy workflow

### K. Launch-day verification
- [ ] `curl -sI https://devworksai.io/pharma` returns `200` (not 404)
- [ ] `curl -s https://devworksai.io/pharma | grep -E '<title>|rel="canonical"|<h1'` shows page-specific values
- [ ] `curl -sI http://devworksai.io` returns 301 to `https://devworksai.io/`
- [ ] `curl -sI https://devworksai.io/does-not-exist` returns `404`
- [ ] Rich Results Test passes for each page
- [ ] PageSpeed Insights mobile for all three routes
- [ ] Share the URL in LinkedIn Post Inspector and a Slack/X preview, and confirm the correct image and title
- [ ] Chat works on the real domain; quota and kill switch behave
- [ ] Email to `hello@devworksai.io` arrives; replies pass SPF/DKIM/DMARC
- [ ] Search Console sitemap shows "Success" and the three URLs discovered

### L. After launch
- [ ] Week 1: check indexing; fix coverage errors
- [ ] Week 4: review impressions and queries, adjust titles/descriptions
- [ ] Quarterly: refresh FDA/ICH sources, content, dependencies, and the key rotation
