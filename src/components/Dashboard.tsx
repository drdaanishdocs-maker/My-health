import type { ParameterId, Reading, UnitPreferences } from '../types';
import { PARAMETER_CONFIGS } from '../parameterConfig';
import { ParameterCard } from './ParameterCard';

interface Props {
  readings: Reading[];
  prefs: UnitPreferences;
  onSelectParameter: (id: ParameterId) => void;
}

export function Dashboard({ readings, prefs, onSelectParameter }: Props) {
  const getReadings = (id: ParameterId) =>
    readings
      .filter((r) => r.parameterId === id)
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  const allLatest = PARAMETER_CONFIGS.map((cfg) => {
    const rs = getReadings(cfg.id);
    const latest = rs[rs.length - 1];
    return latest ? cfg.getStatus(latest) : 'neutral';
  });

  const alertCount = allLatest.filter((s) => s === 'danger').length;
  const cautionCount = allLatest.filter((s) => s === 'warning').length;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Health Dashboard</h1>
              <p className="text-sm text-slate-500 mt-0.5">Track your vital signs &amp; wellness</p>
            </div>
            <div className="flex gap-2">
              {alertCount > 0 && (
                <span className="bg-red-100 text-red-700 text-xs font-medium px-2.5 py-1 rounded-full">
                  {alertCount} Alert{alertCount !== 1 ? 's' : ''}
                </span>
              )}
              {cautionCount > 0 && (
                <span className="bg-amber-100 text-amber-700 text-xs font-medium px-2.5 py-1 rounded-full">
                  {cautionCount} Caution{cautionCount !== 1 ? 's' : ''}
                </span>
              )}
              {alertCount === 0 && cautionCount === 0 && (
                <span className="bg-emerald-100 text-emerald-700 text-xs font-medium px-2.5 py-1 rounded-full">
                  All Normal
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {PARAMETER_CONFIGS.map((cfg) => (
            <ParameterCard
              key={cfg.id}
              config={cfg}
              readings={getReadings(cfg.id)}
              prefs={prefs}
              onClick={() => onSelectParameter(cfg.id)}
            />
          ))}
        </div>

        <section className="mt-8 bg-white rounded-2xl shadow-sm p-5">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">
            Status Summary
          </h2>
          <div className="divide-y divide-slate-100">
            {PARAMETER_CONFIGS.map((cfg) => {
              const rs = getReadings(cfg.id);
              const latest = rs[rs.length - 1];
              const status = latest ? cfg.getStatus(latest) : 'neutral';
              const statusColors: Record<string, string> = {
                normal: 'text-emerald-600',
                warning: 'text-amber-600',
                danger: 'text-red-600',
                neutral: 'text-slate-400',
              };
              return (
                <button
                  key={cfg.id}
                  onClick={() => onSelectParameter(cfg.id)}
                  className="w-full flex items-center justify-between py-3 hover:bg-slate-50 transition-colors text-left px-2 rounded-lg"
                >
                  <span className="flex items-center gap-2 text-sm text-slate-700">
                    <span>{cfg.icon}</span>
                    {cfg.label}
                  </span>
                  <span className={`text-sm font-medium ${statusColors[status]}`}>
                    {status === 'neutral' ? 'No data' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <p className="text-xs text-slate-400 text-center mt-6">
          Data stored locally on your device · Tap any card to add or view readings
        </p>
      </main>
    </div>
  );
}
