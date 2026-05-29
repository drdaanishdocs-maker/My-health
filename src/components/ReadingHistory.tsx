import { format } from 'date-fns';
import type { Reading, ParameterConfig, UnitPreferences } from '../types';
import { StatusBadge } from './StatusBadge';

interface Props {
  readings: Reading[];
  config: ParameterConfig;
  prefs: UnitPreferences;
  onDelete: (id: string) => void;
}

export function ReadingHistory({ readings, config, prefs, onDelete }: Props) {
  const useAlt =
    (config.id === 'weight' && prefs.weight === 'lbs') ||
    (config.id === 'temperature' && prefs.temperature === 'F') ||
    (config.id === 'water' && prefs.water === 'ml');
  const unit = useAlt && config.altUnit ? config.altUnit : config.unit;

  const sorted = [...readings].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  if (sorted.length === 0) {
    return (
      <p className="text-sm text-slate-400 text-center py-8">No readings yet.</p>
    );
  }

  return (
    <div className="space-y-2">
      {sorted.map((r) => {
        const status = config.getStatus(r);
        return (
          <div
            key={r.id}
            className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3 hover:bg-slate-100 transition-colors"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-slate-800">
                  {config.formatValue(r, useAlt)} {unit}
                </span>
                <StatusBadge status={status} />
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {format(new Date(r.timestamp), 'MMM d, yyyy · h:mm a')}
              </p>
              {r.notes && (
                <p className="text-xs text-slate-500 mt-0.5 italic">"{r.notes}"</p>
              )}
            </div>
            <button
              onClick={() => onDelete(r.id)}
              className="ml-3 text-slate-300 hover:text-red-500 transition-colors text-lg leading-none"
              title="Delete reading"
            >
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
}
