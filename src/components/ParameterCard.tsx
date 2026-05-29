import type { ParameterConfig, Reading, UnitPreferences } from '../types';
import { StatusBadge, statusRingClass } from './StatusBadge';

interface Props {
  config: ParameterConfig;
  readings: Reading[];
  prefs: UnitPreferences;
  onClick: () => void;
}

export function ParameterCard({ config, readings, prefs, onClick }: Props) {
  const latest = readings[readings.length - 1];
  const status = latest ? config.getStatus(latest) : 'neutral';
  const useAlt =
    (config.id === 'weight' && prefs.weight === 'lbs') ||
    (config.id === 'temperature' && prefs.temperature === 'F') ||
    (config.id === 'water' && prefs.water === 'ml');
  const unit = useAlt && config.altUnit ? config.altUnit : config.unit;
  const displayValue = latest ? config.formatValue(latest, useAlt) : '—';

  return (
    <button
      onClick={onClick}
      className={`bg-white rounded-2xl p-5 shadow-sm ring-2 ${statusRingClass(status)} hover:shadow-md transition-all text-left w-full cursor-pointer`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl">{config.icon}</span>
        <StatusBadge status={status} />
      </div>
      <p className="text-sm font-medium text-slate-500 mb-1">{config.label}</p>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold text-slate-800">{displayValue}</span>
        {latest && <span className="text-sm text-slate-400">{unit}</span>}
      </div>
      <p className="text-xs text-slate-400 mt-2">
        {readings.length === 0
          ? 'No readings yet'
          : `${readings.length} reading${readings.length !== 1 ? 's' : ''}`}
      </p>
    </button>
  );
}
