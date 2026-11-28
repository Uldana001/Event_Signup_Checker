# AGENTS.md

## Purpose
Event Sign-up Checker — a fictional, in-memory demo app for a university assignment. Pure frontend: no backend, no database, no network calls, no real personal data.

## Architecture
- `src/lib/validation.ts` — input validation only (rules 1–2).
- `src/lib/signup.ts` — pure core logic, never mutates its input state.
- `src/lib/messages.ts` / `src/lib/constants.ts` — exact strings, codes, `TODAY_DAY`, `MAX_SEATS_PER_REQUEST`.
- `src/App.tsx`, `src/components/` — UI layer.
- `src/lib/signup.test.ts` — the eight contract tests.

## Safe commands
- `npm test`
- `npm run typecheck`
- `npm run build`
- `npm run lint`

## Forbidden actions
- No new dependencies (vitest is pinned to `^2.1.9` — do not upgrade).
- No `git push`.
- No secrets or API keys of any kind.
- Do not change the feature contract (rules, order, codes, or messages) to make tests pass.
