import { useState } from 'react';
import { Ticket } from 'lucide-react';
import type { RawRequest } from '../lib/validation';

interface Props {
  events: { id: string; name: string; cancelled: boolean }[];
  onSubmit: (raw: RawRequest) => void;
  onReset: () => void;
}

export function SignupForm({ events, onSubmit, onReset }: Props) {
  const [eventId, setEventId] = useState(events[0]?.id ?? '');
  const [studentId, setStudentId] = useState('');
  const [seatsText, setSeatsText] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ eventId, studentId, seatsText });
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-200 p-6 space-y-5"
    >
      <div className="flex items-center gap-2 text-slate-900">
        <Ticket className="h-5 w-5 text-emerald-600" />
        <h2 className="text-lg font-semibold">New registration</h2>
      </div>

      <label className="block">
        <span className="block text-sm font-medium text-slate-700 mb-1">
          Event
        </span>
        <select
          value={eventId}
          onChange={(e) => setEventId(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
        >
          {events.map((ev) => (
            <option key={ev.id} value={ev.id}>
              {ev.name}
              {ev.cancelled ? ' (cancelled)' : ''}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="block text-sm font-medium text-slate-700 mb-1">
          Student ID
        </span>
        <input
          type="text"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          placeholder="S001"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
        />
      </label>

      <label className="block">
        <span className="block text-sm font-medium text-slate-700 mb-1">
          Seats (1-2)
        </span>
        <input
          type="text"
          value={seatsText}
          onChange={(e) => setSeatsText(e.target.value)}
          placeholder="1"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
        />
      </label>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          className="flex-1 rounded-lg bg-emerald-600 px-4 py-2.5 font-medium text-white hover:bg-emerald-700 active:scale-[0.99] transition"
        >
          Register
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded-lg px-4 py-2.5 font-medium text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50 active:scale-[0.99] transition"
        >
          Reset data
        </button>
      </div>
    </form>
  );
}
