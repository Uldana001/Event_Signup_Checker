# Event Sign-up Checker

A small fictional demo app for checking student event sign-up requests against a fixed set of business rules. No backend, no database, no network calls — all data lives in memory and resets on reload or via the "Reset data" button.

## What it does

The app shows four fictional events (Hackathon Night, Career Talk, Board Game Evening, Study Skills Workshop) with their capacity, current registrations, and registration deadline. A form lets you submit a request made of an event, a student ID (format `S001`), and a seats request (`1` or `2`). The app answers with exactly one decision: **Accepted**, **Rejected**, or **Validation error**, including a reason code, a human-readable message, and the seats left after the decision (when available).

Rules are checked in this fixed order, and only the first failure is reported:

1. Student ID must match `S` followed by three digits → Validation error `INVALID_ID`.
2. Seats must be a whole number from 1 to 2 → Validation error `INVALID_SEATS`.
3. Unknown event → Rejected `EVENT_NOT_FOUND`.
4. Event cancelled → Rejected `EVENT_CANCELLED`.
5. Today (day 10) is past the event's deadline → Rejected `REGISTRATION_CLOSED`.
6. Student already registered for this event → Rejected `DUPLICATE`.
7. Not enough remaining seats → Rejected `NOT_ENOUGH_SEATS`.
8. Otherwise → Accepted `ACCEPTED`; the event's registered count increases and the registration is stored.

Validation errors and rejections never change any data.

## Architecture

Three separate concerns:

- `src/lib/validation.ts` — input validation only (rules 1–2).
- `src/lib/signup.ts` — pure core logic: `createInitialState()` and `registerStudent(state, request)` returning `{ result, state }`. The input state is never mutated; a new state is returned.
- `src/App.tsx` and `src/components/` — the UI (form, result panel, event list).
- `src/lib/messages.ts` — the exact message strings and codes.
- `src/lib/constants.ts` — `TODAY_DAY = 10` and `MAX_SEATS_PER_REQUEST = 2`.

## Install and run

```bash
npm install
npm run dev      # start the dev server
```

## Test / typecheck / build

```bash
npm test        # run the Vitest suite once (vitest 2.1.9)
npm run typecheck
npm run build
npm run lint
```

The test suite (`src/lib/signup.test.ts`) has eight tests covering the acceptance, rejection, and validation paths, and each test verifies the input state was not mutated.

## Data note

All events, students, and numbers are fictional and exist only for this assignment. No real personal data is used or stored.
