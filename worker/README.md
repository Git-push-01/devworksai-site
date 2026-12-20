# PV Inspection Readiness Assistant – API proxy

Cloudflare Worker that sits between the website chat and the Anthropic API. The browser never sees the API key.

## Request flow

1. Origin must match `ALLOWED_ORIGINS` (exact match, also enforced via CORS).
2. Body limits (4 KB, 600-char question), JSON only, POST only.
3. Cloudflare Turnstile token verified server-side (blocks bots, token is single use, hostname checked).
4. Quotas reserved atomically in a Durable Object **before** any paid call:
   - By default, one question per client in a fixed 24-hour window (`PER_USER_LIMIT`), keyed by a salted SHA-256 of the IP (IPv6 by /64; raw IPs are never stored) and an 8 s minimum gap between questions. People sharing an IP also share this limit.
   - A default global ceiling of 20 questions in a fixed 24-hour window (`GLOBAL_DAILY_LIMIT`) across everyone. Each window begins with the first reservation after the previous window expires.
   - Slots are refunded if a model call fails, even though a preceding call may have incurred charges.
5. Pass 1 (master prompt) drafts an answer or asks for more context; pass 2 (verification prompt) re-checks every claim and citation against the source library and corrects it. Both use forced tool-calls, so output is schema-validated JSON.
6. Response is rebuilt server-side: citations survive only if the id is in the library, and titles/URLs come from the library, never from the model.

## Cost ceiling

Each question makes up to two model calls, each capped at 1,800 output tokens; user questions are limited to 600 characters and additional context to 900. These quotas are not a hard spend cap because failed attempts are refunded and may still incur charges. Set a separate provider-side spending limit and alerts, and use `CHAT_ENABLED="false"` to switch the demo off.

## One-time setup

```bash
cd worker && npm install
npx wrangler login
npx wrangler secret put ANTHROPIC_API_KEY   # dedicated key, see below
npx wrangler secret put TURNSTILE_SECRET    # from Cloudflare > Turnstile
npx wrangler secret put HASH_SALT           # any long random string
npx wrangler deploy
```

Then set `VITE_CHAT_API_URL` and `VITE_TURNSTILE_SITE_KEY` (public values) in the site build (see `/.env.example`).

## Do these in the dashboards (they are your hard spend stops)

- **Anthropic Console:** create a dedicated workspace and key for this app, set a monthly spend limit and low-balance alerts there. Never reuse a key from another project; rotate if it is ever exposed.
- **Cloudflare:** add a WAF rate-limiting rule on `/api/chat` (e.g. 10 requests/min per IP) and enable Bot Fight Mode. Turnstile: restrict the widget to your domain.
- Keep `workers_dev = false` and bind the Worker to a route on your own domain if you want it off the public workers.dev namespace.

## Client deployments

The public build contains only public FDA/ICH sources. For a client, add their SOPs, internal guidance and local rules to `CLIENT_SOURCES` in `src/knowledge.ts` (ids start with `CLIENT-`) and deploy a separate Worker with its own secrets, origin and quotas so data stays isolated per client.

## Keeping sources current

Sources are verified excerpts in `src/knowledge.ts` with a currency note each. Re-check them when FDA/ICH publish changes (eCFR and the Federal Register have free APIs for change detection; FDA guidance and ICH documents are PDFs).
