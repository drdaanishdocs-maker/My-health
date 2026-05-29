import type { StatusLevel } from '../types';

const CONFIG: Record<StatusLevel, { bg: string; text: string; label: string }> = {
  normal: { bg: 'bg-emerald-100', text: 'text-emerald-700', label: 'Normal' },
  warning: { bg: 'bg-amber-100', text: 'text-amber-700', label: 'Caution' },
  danger: { bg: 'bg-red-100', text: 'text-red-700', label: 'Alert' },
  neutral: { bg: 'bg-slate-100', text: 'text-slate-600', label: 'Recorded' },
};

export function StatusBadge({ status }: { status: StatusLevel }) {
  const { bg, text, label } = CONFIG[status];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${bg} ${text}`}>
      {label}
    </span>
  );
}

export function statusDotClass(status: StatusLevel): string {
  return {
    normal: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-red-500',
    neutral: 'bg-slate-400',
  }[status];
}

export function statusRingClass(status: StatusLevel): string {
  return {
    normal: 'ring-emerald-200',
    warning: 'ring-amber-200',
    danger: 'ring-red-200',
    neutral: 'ring-slate-200',
  }[status];
}
