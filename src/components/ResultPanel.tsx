import { AlertCircle, Ban, CheckCircle2, Info } from 'lucide-react';
import type { Result } from '../lib/signup';

const STYLES = {
  Accepted: {
    wrap: 'bg-emerald-50 ring-emerald-200',
    icon: 'text-emerald-600',
    title: 'text-emerald-900',
    detail: 'text-emerald-700',
    Icon: CheckCircle2,
  },
  Rejected: {
    wrap: 'bg-rose-50 ring-rose-200',
    icon: 'text-rose-600',
    title: 'text-rose-900',
    detail: 'text-rose-700',
    Icon: Ban,
  },
  'Validation error': {
    wrap: 'bg-amber-50 ring-amber-200',
    icon: 'text-amber-600',
    title: 'text-amber-900',
    detail: 'text-amber-700',
    Icon: AlertCircle,
  },
} as const;

export function ResultPanel({ result }: { result: Result }) {
  const s = STYLES[result.decision];
  const Icon = s.Icon;

  return (
    <div className={`rounded-2xl ring-1 p-5 ${s.wrap}`} aria-live="polite">
      <div className="flex items-start gap-3">
        <Icon className={`h-6 w-6 shrink-0 mt-0.5 ${s.icon}`} />
        <div className="min-w-0">
          <p className={`font-semibold ${s.title}`}>
            {result.decision}
            <span className={`ml-2 font-mono text-xs font-normal ${s.detail}`}>
              {result.code}
            </span>
          </p>
          <p className={`text-sm mt-1 ${s.detail}`}>{result.message}</p>
          <p className={`text-sm mt-2 font-medium ${s.detail}`}>
            {result.seatsLeft === null
              ? 'Seats left: not available'
              : `Seats left: ${result.seatsLeft}`}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ResultPlaceholder() {
  return (
    <div
      className="rounded-2xl ring-1 ring-slate-200 bg-white p-5 flex items-start gap-3"
      aria-live="polite"
    >
      <Info className="h-6 w-6 shrink-0 mt-0.5 text-slate-400" />
      <div>
        <p className="font-semibold text-slate-900">No result yet</p>
        <p className="text-sm text-slate-500 mt-1">
          Submit a registration to see the outcome here.
        </p>
      </div>
    </div>
  );
}
