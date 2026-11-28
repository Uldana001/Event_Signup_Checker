# Project memory

## Product intent & audience

- University event registration checker: validates signups against strict rules and capacity limits.
- Audience: event organizers/admins validating student registrations.

## Brand personality & voice

- Not yet inferred from UI work.

## Visual design & UX direction

- No UI work requested yet; app currently has a core validation library with tests.
- Stack: Vite + React + TypeScript + Tailwind + Lucide; `@/` alias to `src/`.

## Decisions, constraints & rationale

- Core library at `src/lib/signup` exposes `registerStudent(state, { eventId, studentId, seatsText })` returning `{ result, state }`.
- `createInitialState()` seeds events (e.g. `EV4` exists) and registrations; `snapshot()` used in tests to verify immutability.
- Result shape: `result.decision` (string like `"Rejected"`, `"Validation error"`, likely `"Accepted"`), `result.code` (constants `EVENT_NOT_FOUND`, `INVALID_SEATS`, others), `result.seatsLeft` (number or `null`).
- Validation rules inferred: unknown event → Rejected / `EVENT_NOT_FOUND` / `seatsLeft null`; `seatsText` must be a positive integer (trimming considered; `"0"`, `""`, `" 1"` all invalid → `INVALID_SEATS`).
- Strict immutability: input `state` must not be mutated; tests assert `next === state` and snapshot equality.
- Test file `src/lib/signup.test.ts` holds T1–T10; T1–T8 must remain unchanged.
- User issues scoped, incremental tasks ("make these changes and nothing else"); prefers diffs shown, no command execution unless asked.

## Open questions & assumptions

- Full list of decision codes/constants beyond `EVENT_NOT_FOUND` and `INVALID_SEATS` not yet enumerated.
- Exact accepted-decision label and other validation rules (capacity, duplicate student, seat overflow) to be confirmed as tests/work progress.
- No UI/visual design direction established yet.