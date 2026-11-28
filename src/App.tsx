import { useState } from 'react';
import { CalendarCheck, CalendarDays, RotateCcw } from 'lucide-react';
import { SignupForm } from './components/SignupForm';
import { ResultPanel, ResultPlaceholder } from './components/ResultPanel';
import {
  createInitialState,
  registerStudent,
  type Result,
  type State,
} from './lib/signup';
import type { RawRequest } from './lib/validation';

export default function App() {
  const [state, setState] = useState<State>(createInitialState);
  const [result, setResult] = useState<Result | null>(null);

  const handleSubmit = (raw: RawRequest) => {
    const { result, state: next } = registerStudent(state, raw);
    setState(next);
    setResult(result);
  };

  const handleReset = () => {
    setState(createInitialState());
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-5 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600">
            <CalendarCheck className="h-5 w-5 text-white" />
          </span>
          <div>
            <h1 className="text-xl font-semibold leading-tight">
              Event Sign-up Checker
            </h1>
            <p className="text-sm text-slate-500">
              Check registration requests against seat rules.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-6">
            <SignupForm
              events={state.events}
              onSubmit={handleSubmit}
              onReset={handleReset}
            />
            {result ? (
              <ResultPanel result={result} />
            ) : (
              <ResultPlaceholder />
            )}
          </div>

          <section className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <CalendarDays className="h-5 w-5 text-emerald-600" />
              <h2 className="text-lg font-semibold">Events</h2>
            </div>
            <ul className="divide-y divide-slate-100">
              {state.events.map((ev) => {
                const seatsLeft = ev.capacity - ev.registered;
                const full = seatsLeft <= 0;
                return (
                  <li
                    key={ev.id}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0">
                      <p className="font-medium truncate">
                        {ev.name}{' '}
                        <span className="font-mono text-xs text-slate-400">
                          {ev.id}
                        </span>
                      </p>
                      <p className="text-sm text-slate-500">
                        {ev.registered} registered of {ev.capacity} · deadline
                        day {ev.deadlineDay}
                        {ev.cancelled ? ' · cancelled' : ''}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-sm font-medium ${
                        ev.cancelled
                          ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-200'
                          : full
                            ? 'bg-slate-100 text-slate-600 ring-1 ring-slate-200'
                            : 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                      }`}
                    >
                      {seatsLeft} left
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 flex items-center gap-2 text-xs text-slate-400">
              <RotateCcw className="h-3.5 w-3.5" />
              "Reset data" restores the original event figures and clears all
              registrations.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
