# Enterprise Launch Readiness Checklist (Go / No-Go)

Scope: `https://devworksai.io` (static React site on GitHub Pages) plus the optional Cloudflare Worker chat demo.
Use: a release is **GO** only when every **P0** item is checked with evidence, no **P1** is open without a named owner and a date, and the sign-offs in section 17 are complete. Record evidence (a link, a screenshot, a command output) next to each item.

Legend: **P0** launch blocker, **P1** fix within 30 days, **P2** continuous improvement. **[AI]** an assistant can implement, **[H]** needs a human (account, identity, legal, money).

Related: [HUMAN-TODO.md](./HUMAN-TODO.md) (what only you can do), [PRODUCTION-SEO-CHECKLIST.md](./PRODUCTION-SEO-CHECKLIST.md) (SEO build prompt).

Status note (2026-12-20): the editorial redesign is merged at `246179f`, and its GitHub Pages workflow completed successfully. The current environment could not resolve the public domain, so production HTTP/DNS, certificate, and redirect checks remain unverified. Historical dates, DNS observations, and advisory counts below must be rechecked before sign-off.

---

## 0. Crawl-control files: do you need `robots.txt`, `sitemap.xml`, and friends?

| File | Needed? | Notes for this site |
|------|---------|---------------------|
| `robots.txt` | **Yes (P0)** | Exists. Keep `Allow: /` and the `Sitemap:` line. Do not block `/assets/` (CSS/JS), or Google cannot render the pages. It is **not a security control**: it never hides a URL. Add an explicit AI-crawler policy once you decide it (GPTBot, ClaudeBot, Google-Extended, PerplexityBot, CCBot). |
| `sitemap.xml` | **Yes (P0)** | Exists, but has no `lastmod`, and `/privacy` and `/terms` are not yet in it. Generate it at build so it never drifts. |
| `<meta name="robots">` / `X-Robots-Tag` | **Yes for non-prod** | Any preview, staging, or `*.github.io` / `*.workers.dev` host must be `noindex`. GitHub Pages cannot send headers, so use a meta tag on those builds. |
| `404.html` | **Yes (P0)** | Must be a real page that returns HTTP 404. Today the JS redirect trick makes `/pharma` return 404. |
| `llms.txt` | Optional (P2) | Short site summary for LLM crawlers. Harmless, low effort. |
| `humans.txt` | No | Skip. |
| `.well-known/security.txt` | **Yes (P1)** | Vulnerability disclosure contact. Standard for enterprise sites (RFC 9116). |
| `site.webmanifest` | P1 | Name, icons, theme colour. |
| `ads.txt` / `app-ads.txt` | No | Only if you run ads. |
| `CNAME` | **Yes (P0)** | Exists. Required by GitHub Pages for the custom domain. |

Suggested `robots.txt` once the AI-crawler decision is made (the decision is yours, so this is a template):

```text
User-agent: *
Allow: /

# Example if you choose to opt out of AI training but stay searchable:
# User-agent: GPTBot
# Disallow: /
# User-agent: Google-Extended
# Disallow: /
# User-agent: CCBot
# Disallow: /

Sitemap: https://devworksai.io/sitemap.xml
```

---

## 1. Governance and release management

- [ ] **P0 [H]** Named owner for the site, the Worker, DNS/domain, and the Anthropic/Cloudflare accounts (a person, not "the team")
- [ ] **P0 [H]** A second person has recovery access to the domain registrar, GitHub, Cloudflare, and Anthropic (no single point of failure)
- [ ] **P0 [AI]** Release goes through a pull request into `main`; `main` is protected (required checks, no force-push, no direct pushes)
- [ ] **P0 [AI]** CI gates: lint, typecheck (site and worker), build, link check, HTML/SEO validation, accessibility, Lighthouse budgets
- [ ] **P1 [AI]** Tagged releases and a changelog
- [ ] **P0 [H]** Written rollback plan, tested once (revert the merge commit, redeploy, verify). Target: rollback in under 15 minutes
- [ ] **P1 [H]** Launch communication plan (who announces, when, where) and a freeze window after launch
- [ ] **P1 [H]** RACI/contact sheet for incidents (who is paged, who decides to disable the chat)

## 2. Domain, DNS, and TLS

- [ ] **P0** `devworksai.io` auto-renew on, registrar lock on, 2FA on the registrar, contact email is monitored
- [ ] **P0** Apex is canonical; `www` 301s to apex; `http` 301s to `https` (all three verified live today)
- [ ] **P0** GitHub Pages "Enforce HTTPS" on, certificate valid with at least 30 days left (recheck live certificate; the 2026-10-17 snapshot reported 2026-12-28 expiry)
- [ ] **P1 [H]** CAA record limiting certificate issuance (none exists today)
- [ ] **P1 [H]** DNSSEC enabled if the registrar supports it
- [ ] **P1** HSTS with `max-age` of at least 1 year; submit to the preload list only after confirming every subdomain is HTTPS (needs a proxy that can set headers)
- [ ] **P0** Email DNS preserved on any DNS change: MX, SPF, DKIM, DMARC (snapshot the zone before editing)
- [ ] **P1** Registrar and DNS zone export stored somewhere other than the registrar

## 3. Email authentication and deliverability

- [ ] **P0 [H]** Inbound mail to `hello@devworksai.io` tested end to end
- [ ] **P0 [H]** Outbound mail from that address passes SPF, DKIM, and DMARC (current DMARC is `p=reject` with strict alignment, so unauthenticated senders are rejected)
- [ ] **P1** MTA-STS and TLS-RPT records
- [ ] **P1** DMARC reports (`rua`) are actually read; monitor weekly for the first month
- [ ] **P2** BIMI (logo in the inbox) once DMARC is enforced and you have a trademark/VMC if desired

## 4. Hosting, infrastructure, and resilience

- [ ] **P0** Decision recorded: GitHub Pages only, or Cloudflare proxy in front (needed for response headers, WAF, rate limiting, and caching control)
- [ ] **P0** Worker reachable at a stable URL (`workers_dev` or a route), with `ALLOWED_ORIGINS` matching the production origin exactly
- [ ] **P0** Worker secrets set (`ANTHROPIC_API_KEY`, `TURNSTILE_SECRET`, `HASH_SALT`), none in git, `.env` and `.dev.vars` ignored (verified in `.gitignore`)
- [ ] **P1** Staging environment: separate Worker, separate Turnstile widget, separate Anthropic key with a tiny cap
- [ ] **P1** Infrastructure documented: where each piece runs, who owns it, how to redeploy it from scratch
- [ ] **P1** Backups: repo mirrored or exported; Worker config in git; secrets in a password manager with a recovery path
- [ ] **P1** Graceful failure: site works if the Worker is down (chat shows a clear message; the rest of the page is unaffected)
- [ ] **P2** CDN failover plan; status page (Better Stack, Instatus) if you want customers to see uptime

## 5. Security

- [ ] **P0** Dependency audit clean for high/critical (the implementation branch resolved the pre-fix findings; fresh site and Worker audits report zero vulnerabilities. Recheck after merge)
- [ ] **P0** No secrets in git history (run gitleaks/trufflehog over full history once)
- [ ] **P0** Worker abuse controls verified live: origin check, Turnstile, per-user and global quotas, body limits, kill switch `CHAT_ENABLED=false`
- [ ] **P0 [H]** Anthropic monthly spend limit and alerts set; dedicated key; documented rotation
- [ ] **P0 [H]** 2FA/passkeys on GitHub, Cloudflare, Anthropic, registrar, email, password manager
- [ ] **P1** Content-Security-Policy (allow only `self`, `challenges.cloudflare.com`, the Worker origin), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'none'`. Requires a header-capable proxy; document the fallback if you stay on Pages
- [ ] **P1** Subresource integrity or self-hosting for third-party scripts (Turnstile must load from Cloudflare; load it only on `/pharma` when the demo is visible)
- [ ] **P1** Dependabot (root, `/worker`, GitHub Actions) and secret scanning with push protection
- [ ] **P1** GitHub Actions hardened: pin actions to commit SHAs, least-privilege `permissions`, no untrusted input in `run:`
- [ ] **P1** `security.txt` published; a monitored `security@` mailbox
- [ ] **P1** Third-party penetration test or at least an automated scan (OWASP ZAP baseline) against production, findings triaged
- [ ] **P1** Prompt-injection and data-leak review of the chat: confirm it cannot reveal the system prompt, cannot be steered into off-topic use, citations are rebuilt server-side (already designed this way), and PHI warnings are shown
- [ ] **P2** Threat model written (one page): assets, abuse cases, mitigations

## 6. Privacy, legal, and compliance

- [ ] **P0 [H]** Privacy policy published, covering: what the chat collects (question text, hashed IP), that text is sent to Anthropic, retention, contact for requests
- [ ] **P0 [H]** Terms of use / demo disclaimer published: demo only, no PHI or patient data, not legal or regulatory advice, no guarantee of accuracy
- [ ] **P0 [AI]** Visible disclaimer next to the chat widget and in the footer
- [ ] **P0 [H]** Legal entity details correct in the footer (DevWorks AI LLC, copyright year, address or contact method)
- [ ] **P1 [H]** Decide on cookie/consent: if analytics sets cookies or uses personal identifiers, you need consent for EU/UK/California visitors; a cookieless provider (Plausible, Fathom, Cloudflare Web Analytics) avoids the banner
- [ ] **P1 [H]** Data processing agreement in place with Anthropic and Cloudflare; confirm the Anthropic data-retention/training terms for your API tier
- [ ] **P1 [H]** Counsel review of the pharma content: claims such as "cited sources" and "full audit trail", trademarks, and use of FDA/ICH material (public sources, but confirm attribution)
- [ ] **P1 [H]** Accessibility statement (see section 8)
- [ ] **P1 [H]** Open-source license review of dependencies (the root and worker lockfiles)
- [ ] **P2** Trademark search for "DevWorks AI"; register if desired
- [ ] **P2** If you will sell to regulated clients: plan for a security questionnaire pack (SOC 2 roadmap, vendor security answers)

## 7. Performance and reliability

- [ ] **P0 [AI]** Lighthouse mobile at least 95 (Performance, Accessibility, Best Practices, SEO) on `/`, `/web`, `/pharma`, `/privacy`, `/terms`
- [ ] **P0 [AI]** Core Web Vitals: LCP under 2.5 s, INP under 200 ms, CLS under 0.1 (lab now, field data from Search Console after launch)
- [ ] **P1 [AI]** Performance budgets enforced in CI (JS under about 150 KB gzip on first load, no unused fonts)
- [ ] **P1 [AI]** Fonts: self-hosted (already), subset to latin, preload the critical file, `font-display: swap`
- [ ] **P1 [AI]** Chat and Turnstile code lazy-loaded; route-level code splitting
- [ ] **P1** Caching: hashed assets are immutable; HTML revalidates (needs header control)
- [ ] **P1** Test on real devices and slow 4G; test with JS disabled (content must still render after prerendering)
- [ ] **P1** Uptime monitoring with alerts for `/`, `/pharma`, and the Worker health path; target 99.9%
- [ ] **P1** Load/abuse test of the Worker at 2x expected traffic; confirm quotas hold and cost stays under the cap
- [ ] **P2** Real-user monitoring (CrUX via Search Console is enough to start)

## 8. Accessibility (WCAG 2.2 AA)

- [ ] **P0 [AI]** Automated: axe-core and Lighthouse clean on every route, both light and dark themes
- [ ] **P0 [AI]** Contrast at least 4.5:1 body and 3:1 large text/UI in both themes (the green accent and muted `ink-2` text need checking in dark mode)
- [ ] **P0 [AI]** Keyboard-only walkthrough: skip link, visible focus, mobile menu, theme toggle, chat input and send, no keyboard traps
- [ ] **P0 [AI]** Chat answers announced with `aria-live`; error and quota messages are announced
- [ ] **P1 [AI]** `prefers-reduced-motion` honoured by the `Reveal` animations; zoom to 200% and 400% reflow works
- [ ] **P1 [H]** Manual screen reader pass (VoiceOver on Safari, NVDA on Windows)
- [ ] **P1 [H]** Accessibility statement with a contact method

## 9. SEO foundations (full detail in the SEO checklist)

- [ ] **P0 [AI]** Each route is prerendered to its own HTML with real content (today: empty root div)
- [ ] **P0 [AI]** Unique title, description, and self-referencing canonical per route (today: the homepage's values everywhere)
- [ ] **P0 [AI]** Real 404 with HTTP 404; no catch-all redirect to `/`
- [ ] **P0 [AI]** `robots.txt` and `sitemap.xml` correct, sitemap submitted in Search Console and Bing
- [ ] **P1 [AI]** JSON-LD: Organization, WebSite, ProfessionalService/Service, BreadcrumbList, FAQPage (real FAQs only), validated
- [ ] **P1 [AI]** Route-specific Open Graph and Twitter images, previews verified in LinkedIn Post Inspector
- [ ] **P1 [AI]** One H1 per page, sound heading outline, descriptive internal links, image alt text with dimensions
- [ ] **P1 [H]** Search Console and Bing Webmaster verified (DNS TXT), baseline recorded
- [ ] **P2 [H]** Content plan: 3 or more insight articles on real queries; backlink and directory plan

## 10. Content, brand, and trust

- [ ] **P0 [H]** Every claim on the site is true and defensible; nothing implies certification, compliance status, or client relationships you cannot prove
- [ ] **P0 [H]** Pharma regulatory/QA subject-matter review of the knowledge base excerpts and the demo behaviour
- [ ] **P0 [H]** Proofreading pass (spelling, grammar, tone, consistent name "DevWorks AI") on every page
- [ ] **P1 [H]** Real founder bio, photo, and credentials; permissioned case studies or testimonials
- [ ] **P1 [H]** Consistent brand across LinkedIn, GitHub, email signature, OG image, and favicon; brand guidelines (logo, colours, type) in one page
- [ ] **P1 [H]** Contact path tested: `mailto:` opens correctly; a response-time commitment is set
- [ ] **P2** Contact form with spam protection and CRM routing, if `mailto:` is not enough for lead tracking

## 11. Cross-browser and device QA

- [ ] **P0** Chrome, Safari, Firefox, Edge (latest two versions); iOS Safari and Android Chrome
- [ ] **P0** Breakpoints: 320, 375, 768, 1024, 1440, 1920 and ultrawide; landscape phone
- [ ] **P0** Light and dark theme on every page; no flash of wrong theme on load
- [ ] **P1** Print stylesheet check (someone will print or save to PDF)
- [ ] **P1** Deep links and refresh work on every route (`/web`, `/pharma`, `/pharma#demo`)
- [ ] **P1** Chat demo: success, quota exceeded, Turnstile failure, network failure, Worker disabled, very long input, special characters

## 12. Analytics, monitoring, and observability

- [ ] **P0 [H]** Analytics provider chosen and installed (consistent with section 6 consent decision)
- [ ] **P1 [AI]** Events: CTA clicks, demo started, demo answered (count only, never question text), outbound social clicks
- [ ] **P1** Worker logging: errors and quota events without personal data; Cloudflare alerts on error-rate spikes
- [ ] **P1** Anthropic and Cloudflare billing alerts at 50%, 80%, and 100% of budget
- [ ] **P1** Search Console email alerts on; weekly check for the first month
- [ ] **P2** Dashboard with traffic, conversions (emails received), Core Web Vitals, chat usage and cost

## 13. Incident response and operations

- [ ] **P0** Runbook: how to disable the chat (`CHAT_ENABLED=false` and redeploy), rotate each key, roll back the site, restore DNS
- [ ] **P0** Key-compromise drill: rotate the Anthropic key and the Turnstile secret once in staging, time it
- [ ] **P1** Incident severity levels, an on-call contact, and a postmortem template
- [ ] **P1** Change calendar: quarterly review of dependencies, FDA/ICH source currency, TLS/domain renewals, key rotation
- [ ] **P2** Quarterly disaster-recovery exercise

## 14. Documentation

- [ ] **P0** README accurate (implementation branch now documents the GitHub profile, public build variables, static prerendering, and CI checks; review after merge)
- [ ] **P1** Architecture overview (site, worker, Durable Object, third parties) and data-flow diagram showing exactly what leaves the browser
- [ ] **P1** Environment and secrets matrix: name, where stored, who can rotate, rotation interval
- [ ] **P1** Contribution and release guide

## 15. Launch-day runbook

Before:
- [ ] Freeze: no unreviewed merges
- [ ] Snapshot DNS zone and current production `dist`
- [ ] Final CI run green on the release commit; Lighthouse and axe reports saved
- [ ] Anthropic cap and alerts confirmed; kill switch tested

Go:
- [ ] Merge to `main`; watch the Actions deploy; confirm the deployed commit SHA
- [ ] Run the verification commands:

```bash
curl -sI https://devworksai.io/pharma            # expect 200
curl -sI https://devworksai.io/does-not-exist    # expect 404
curl -sI http://devworksai.io                    # expect 301 to https apex
curl -sI https://www.devworksai.io               # expect 301 to apex
curl -s  https://devworksai.io/pharma | grep -E '<title>|rel="canonical"|<h1'
curl -s  https://devworksai.io/robots.txt
curl -s  https://devworksai.io/sitemap.xml
```

- [ ] Smoke test on a phone: home, web, pharma, demo question, contact link
- [ ] Submit sitemap; request indexing for each URL; test share previews
- [ ] Send and receive a real email at `hello@devworksai.io`

After (first 72 hours):
- [ ] Watch Worker errors, Anthropic spend, and Search Console coverage
- [ ] Triage feedback; fix P0 regressions immediately
- [ ] Post-launch review within one week: what broke, what to automate

## 16. Standing cadence

| Frequency | Task |
|-----------|------|
| Weekly (month 1) | Search Console, DMARC reports, uptime, Anthropic spend |
| Monthly | Dependency updates, Lighthouse run, broken-link check |
| Quarterly | Key rotation, FDA/ICH source re-verification, access review, rollback drill |
| Annually | Pen test, privacy/terms review, domain and certificate renewal audit, accessibility audit |

## 17. Sign-off

| Area | Owner | Date | Evidence link | Approved |
|------|-------|------|---------------|----------|
| Engineering (build, CI, rollback) | | | | [ ] |
| Security (secrets, headers, spend caps) | | | | [ ] |
| Legal / privacy (policies, claims) | | | | [ ] |
| Regulatory / QA (pharma content) | | | | [ ] |
| Brand / content (copy, proof, assets) | | | | [ ] |
| SEO / analytics (indexing, tracking) | | | | [ ] |
| Accessibility | | | | [ ] |
| Final go / no-go | | | | [ ] |

Honest status (2026-12-20): the redesign is merged at `246179f`; its Pages workflow succeeded, but public HTTP/DNS could not be verified from the current environment. The `feature/tweaks-minor` branch now includes route prerendering, route-specific metadata, a generated 404, and CI hardening; these changes still need review and deployment. Privacy/terms pages are absent, and the Worker has no public route configured. Production chat variables and human-managed account/legal/regulatory checks remain outstanding. This is still a **NO-GO** until the P0 items above are evidenced and signed off.
