import { useState } from 'react';
import type { ParameterConfig, Reading, UnitPreferences } from '../types';
import { TrendChart } from './TrendChart';
import { ReadingHistory } from './ReadingHistory';
import { AddReadingForm } from './AddReadingForm';

interface Props {
  config: ParameterConfig;
  readings: Reading[];
  prefs: UnitPreferences;
  onAdd: (reading: Reading) => void;
  onDelete: (id: string) => void;
  onUpdatePrefs: (update: Partial<UnitPreferences>) => void;
  onBack: () => void;
}

export function ParameterDetail({
  config,
  readings,
  prefs,
  onAdd,
  onDelete,
  onUpdatePrefs,
  onBack,
}: Props) {
  const [showForm, setShowForm] = useState(false);

  const useAlt =
    (config.id === 'weight' && prefs.weight === 'lbs') ||
    (config.id === 'temperature' && prefs.temperature === 'F') ||
    (config.id === 'water' && prefs.water === 'ml');

  function handleAdd(reading: Reading) {
    onAdd(reading);
    setShowForm(false);
  }

  function handleUnitToggle() {
    if (config.id === 'weight') {
      onUpdatePrefs({ weight: prefs.weight === 'kg' ? 'lbs' : 'kg' });
    } else if (config.id === 'temperature') {
      onUpdatePrefs({ temperature: prefs.temperature === 'C' ? 'F' : 'C' });
    } else if (config.id === 'water') {
      onUpdatePrefs({ water: prefs.water === 'glasses' ? 'ml' : 'glasses' });
    }
  }

  const hasUnitToggle = ['weight', 'temperature', 'water'].includes(config.id);
  const currentUnit = useAlt && config.altUnit ? config.altUnit : config.unit;
  const altUnitLabel = config.altUnit ?? config.unit;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className="text-indigo-600 hover:text-indigo-800 font-medium text-sm flex items-center gap-1"
          >
            ← Back
          </button>
          <span className="text-xl">{config.icon}</span>
          <h1 className="text-lg font-semibold text-slate-800">{config.label}</h1>
          {hasUnitToggle && (
            <button
              onClick={handleUnitToggle}
              className="ml-auto text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-2.5 py-1 rounded-full transition-colors"
            >
              {currentUnit} → {altUnitLabel}
            </button>
          )}
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <section className="bg-white rounded-2xl shadow-sm p-5">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">
            14-Day Trend
          </h2>
          <TrendChart readings={readings} config={config} useAltUnit={useAlt} />
        </section>

        <section className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
              History
            </h2>
            {!showForm && (
              <button
                onClick={() => setShowForm(true)}
                className="bg-indigo-600 text-white rounded-lg px-4 py-1.5 text-sm font-medium hover:bg-indigo-700 transition-colors"
              >
                + Add Reading
              </button>
            )}
          </div>

          {showForm && (
            <div className="mb-6 bg-slate-50 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-slate-600 mb-3">New Reading</h3>
              <AddReadingForm
                config={config}
                prefs={prefs}
                onAdd={handleAdd}
                onCancel={() => setShowForm(false)}
              />
            </div>
          )}

          <ReadingHistory
            readings={readings}
            config={config}
            prefs={prefs}
            onDelete={onDelete}
          />
        </section>
      </main>
    </div>
  );
}
