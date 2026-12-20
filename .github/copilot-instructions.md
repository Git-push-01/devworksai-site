# Development approach

Use the [Ponytail](https://github.com/DietrichGebert/ponytail) approach: choose the
smallest complete solution, not the fewest characters.

- Read the affected flow and its callers before editing.
- Reuse repository components, browser features, and installed dependencies before
  introducing new code or packages.
- Keep changes focused; avoid speculative features, wrappers, and abstractions.
- Preserve validation, explicit errors, security controls, and accessibility.
- Cover new nontrivial behavior with a focused test and report checks that could
  not run rather than claiming success.

## This site

- Keep mock demos clearly labeled and separate from live integrations. Mock
  interactions must not fetch platform data, call paid APIs, or persist user input.
- Treat social safety mentions as candidates for qualified human review, not
  confirmed adverse events or automated regulatory decisions.
- Platform budget displays are simulated until server-side controls and provider
  billing limits are implemented and verified.
- Never place API secrets in browser variables or relax host, origin, Turnstile,
  or quota protections to make a demo work.
- Use existing React components and styling; preserve route prerendering.
- Validate site changes with `npm run build` and `npm run lint` when authorized;
  validate Worker changes with `npm run typecheck` from `worker/`.

These are repository instructions, not the Ponytail plugin. Plugin commands and
hooks are not installed by this file.
