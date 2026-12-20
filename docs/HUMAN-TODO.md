# Human To-Do: things only you can do

Status updated 2026-12-20 against merged commit `246179f` on `main`. The local implementation branch `feature/tweaks-minor` contains unmerged code updates. Items marked **[AI]** are code changes an assistant can do once you decide; everything else needs your accounts, money, identity, or legal judgment. Public production HTTP/DNS status was not independently verified from the current environment.

Status of checks on the implementation branch: site lint/build and Worker typecheck pass; fresh site and Worker audits report zero vulnerabilities.

## Recommended standards-based decisions

These are recommended defaults for owner review, not account or legal decisions made on your behalf.

| Gate | Recommended default |
|------|---------------------|
| AI crawler policy | Keep the public pages available to search and retrieval crawlers. Decide training use separately; `robots.txt` is a cooperative signal, not access control. Google documents `Google-Extended` as a separate Gemini training/grounding control, not Google Search. See [Google-Extended](https://developers.google.com/crawling/docs/google-extended). |
| Analytics | Start with [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/about/) for privacy-oriented page/performance metrics without moving DNS or enabling the proxy. If event-level lead measurement is needed, evaluate a cookieless provider and have counsel confirm consent/notice requirements for your visitors and jurisdictions. |
| Worker hosting | Prefer a production custom domain such as `api.devworksai.io`; use `workers.dev` for development/staging. Cloudflare recommends a custom domain or route for production and requires the custom domain to belong to a Cloudflare zone. Keep Cloudflare proxying the static site optional; migrate DNS only after backing up the zone and preserving Mailgun records. See [Workers routing](https://developers.cloudflare.com/workers/configuration/routing/). |
| Legal, privacy, and proof | Have counsel approve privacy/terms and a data inventory covering chat text, hashed IP, processors, retention, and requests. Publish only verified credentials, genuine project outcomes, and permissioned testimonials; substantiate advertising claims under [16 CFR Part 255](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-255). Have qualified pharma QA/Regulatory reviewers approve source currency, citations, and product claims. |
| Secrets and accounts | Store Anthropic, Turnstile, and `HASH_SALT` only as Worker secrets; use separate staging/production credentials, least privilege, rotation, spend caps, and alerts. `VITE_CHAT_API_URL` and `VITE_TURNSTILE_SITE_KEY` are public browser values and belong in GitHub Actions variables. Use phishing-resistant passkeys/security keys, two recovery admins, offline recovery codes, registrar lock/auto-renew, DNS zone backup, and DNSSEC/CAA where supported. See [GitHub Actions security](https://docs.github.com/actions/security-guides/security-hardening-for-github-actions) and [NIST SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html). |
| Accessibility | Target [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/). Combine automated checks with manual keyboard, screen-reader, zoom/reflow, reduced-motion, and real-device testing; automated scans alone do not establish conformance. |

---

## P0: Remaining human and launch blockers for the full site + chat release

| # | Task | Why / detail |
|---|------|--------------|
| 1 | **DONE: Merge the editorial redesign into `main`** | `main` is at merge commit `246179f` and its GitHub Pages build/deploy workflow completed successfully. The public domain still needs an external HTTP/DNS check. |
| 2 | **Anthropic API key (dedicated)** | console.anthropic.com: create a new workspace and key just for this app. Set a **monthly spend limit** and low-balance alert there. This is the real spend stop. Never reuse another project's key. |
| 3 | **Cloudflare account + Turnstile widget** | Cloudflare dashboard > Turnstile > Add widget, restrict to `devworksai.io`. You get a **site key** (public, goes in the site build) and a **secret** (goes in the Worker). For local testing use Cloudflare's published test keys. |
| 4 | **Generate `HASH_SALT`** | Any long random string, for example `openssl rand -base64 48`. Used to hash IPs for rate limits. Do not lose it, do not commit it. |
| 5 | **Deploy the Worker with secrets** | `cd worker && npm install && npx wrangler login`, then `npx wrangler secret put ANTHROPIC_API_KEY`, `TURNSTILE_SECRET`, `HASH_SALT`, then `npx wrangler deploy`. |
| 6 | **Decide how the Worker is reachable** | `worker/wrangler.toml` has `workers_dev = false` and **no `routes`**, so a deploy produces **no public URL**. `.env.example` assumes a `*.workers.dev` URL, which contradicts that. Options: (a) set `workers_dev = true` (simplest); (b) add a route like `api.devworksai.io/*`, which requires the `devworksai.io` DNS zone to be on Cloudflare (today it is at Squarespace/Google nameservers, per the README). Pick one, then **[AI]** update `wrangler.toml`, `ALLOWED_ORIGINS`, and `.env.example`. |
| 7 | **Set GitHub repo variables for the build** | Repo > Settings > Secrets and variables > Actions > **Variables**: `VITE_CHAT_API_URL` (the Worker URL from #6) and `VITE_TURNSTILE_SITE_KEY`. These are public values, so variables are fine. |
| 8 | **DONE on branch: Pass public chat variables in `deploy.yml`** | The workflow now maps `VITE_CHAT_API_URL` and `VITE_TURNSTILE_SITE_KEY` from repository variables into the build. Set both values after the Worker endpoint and Turnstile widget exist, then verify the deployed demo. |
| 9 | **Cloudflare WAF rate limit + Bot Fight Mode** | The Worker README lists these as the "hard spend stops". Add a rate-limiting rule on `/api/chat` (about 10 req/min/IP). Only available on a zone you control, so it depends on #6(b). If you use workers.dev instead, rely on Turnstile + the Durable Object quotas + the Anthropic spend cap, and accept that. |
| 10 | **End-to-end test the chat on the real domain** | After #1 to #9 and after reconnecting the live component: ask a question on `/pharma`, confirm a cited answer, confirm quota messages (default: one question per client and 20 globally per fixed 24-hour window), confirm `CHAT_ENABLED="false"` kills it. Check the Anthropic usage dashboard afterwards. Confirm the model id `claude-sonnet-4-5` in `wrangler.toml` is still valid. |

## P1: Before you promote the site

| # | Task | Why / detail |
|---|------|--------------|
| 11 | **Privacy policy + terms/disclaimer pages** | None exist. The chat sends user text to Anthropic via your Worker and stores hashed IPs, which must be disclosed. Pharma audience means a clear "demo only, do not enter PHI/patient data, not legal or regulatory advice" notice. Have counsel or a template service (Termly, iubenda, or a lawyer) produce the text. Then **[AI]** add the routes and footer links. |
| 12 | **Regulatory/QA review of the pharma content** | `worker/src/knowledge.ts` holds FDA/ICH source excerpts and `Pharma.tsx` makes claims ("cited sources", "full audit trail"). Someone qualified should verify the excerpts, citations, and currency notes, and approve the marketing claims. A wrong citation in a pharmacovigilance demo is a credibility risk. |
| 13 | **Verify business identity facts** | Legal name "DevWorks AI LLC" (README), state of formation, registered address/phone if you want them on the site (needed for local SEO and trust). Confirm the copyright line. |
| 14 | **Confirm social profiles** | The implementation branch now links to `https://github.com/Git-push-01`. Confirm it is the intended public profile. Open the LinkedIn company page `146666096` manually and confirm it is public and branded. |
| 15 | **Email deliverability (replying as hello@devworksai.io)** | DNS shows Mailgun MX, SPF `include:mailgun.org`, and DMARC `p=reject` with strict alignment (`adkim=s; aspf=s`). Inbound forwarding works, but **if you reply from Gmail "send as hello@devworksai.io" your replies can fail DMARC and be rejected**. Set up proper sending (Mailgun SMTP with DKIM, or Google Workspace and update SPF/DKIM). Send a test to mail-tester.com and Gmail. |
| 16 | **Real content and proof** | Replace anything generic with real case studies, client names you are allowed to name, a real photo/bio, and testimonials with written permission. Review the `WebSite.tsx` work entries for accuracy. |
| 17 | **Google Search Console + Bing Webmaster Tools** | Verify the domain (DNS TXT record at Squarespace; keep the existing Mailgun records), submit `https://devworksai.io/sitemap.xml`, request indexing for `/`, `/web`, `/pharma`. |
| 18 | **Analytics decision + account** | Pick one (Plausible, Fathom, GA4, Cloudflare Web Analytics). Create the property and give the ID to the assistant. If you use GA4 in the US/EU you need a consent banner, which ties to #11. |
| 19 | **Google Business Profile (optional)** | Only if you want local/branded search presence and have a real address or service-area business. Requires postcard/phone verification. |
| 20 | **Confirm apex vs `www`** | Currently `www` 301s to apex, which is good. Confirm that is your intent and keep it. |

## P2: Hardening and hygiene

| # | Task | Why / detail |
|---|------|--------------|
| 21 | **DONE on branch: Resolve dependency advisories** | The pre-fix scan found 6 site advisories (5 high, 1 critical) and 5 Worker advisories (3 high, 2 moderate). Compatible updates were applied; fresh audits, site build/lint, and Worker typecheck now pass. |
| 22 | **GitHub repo protections** | Enable branch protection on `main` (currently unprotected), 2FA on GitHub, Cloudflare, Anthropic, and Squarespace accounts, Dependabot alerts and security updates, secret scanning. |
| 23 | **Key rotation and monitoring** | Calendar a key rotation. Set Anthropic and Cloudflare billing/usage alerts. Add free uptime monitoring (UptimeRobot, Better Stack) for `/` and the Worker. |
| 24 | **Pin local Node** | Your default shell Node is v8.12 and breaks every npm script. `.nvmrc` says 20. Run `nvm alias default 20`. |
| 25 | **Housekeeping** | Delete or merge stale branch `update-linkedin-link`. Decide whether to keep `.vscode/mcp.json`. |
| 26 | **Keep sources current** | Calendar a quarterly recheck of the FDA/ICH source excerpts in `knowledge.ts`. |
| 27 | **Client-isolation plan** | If a client wants their SOPs in the assistant, follow the Worker README: a separate Worker, secrets, origin, and quotas per client, plus a contract and data-processing terms. |

---

## Suggested order of operations

1. #2, #3, #4 (accounts and keys, about 20 min), then the #6 decision.
2. Ask the assistant for the **[AI]** items #6, #8, #21 in one pass.
3. #5, #7, then #1 (merge), then #10 (test).
4. #11 to #18 in parallel with the SEO work in [PRODUCTION-SEO-CHECKLIST.md](./PRODUCTION-SEO-CHECKLIST.md).
5. #9 and #22 to #27 as the post-launch hardening week.
