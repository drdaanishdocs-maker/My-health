import { useState } from 'react';
import { format } from 'date-fns';
import type { ParameterConfig, Reading, UnitPreferences } from '../types';
import type { BloodPressureReading, SingleValueReading } from '../types';

interface Props {
  config: ParameterConfig;
  prefs: UnitPreferences;
  onAdd: (reading: Reading) => void;
  onCancel: () => void;
}

function makeId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function AddReadingForm({ config, prefs, onAdd, onCancel }: Props) {
  const now = format(new Date(), "yyyy-MM-dd'T'HH:mm");

  const [timestamp, setTimestamp] = useState(now);
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [rawValue, setRawValue] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const useAlt =
    (config.id === 'weight' && prefs.weight === 'lbs') ||
    (config.id === 'temperature' && prefs.temperature === 'F') ||
    (config.id === 'water' && prefs.water === 'ml');

  const unit = useAlt && config.altUnit ? config.altUnit : config.unit;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!timestamp) {
      setError('Please set a timestamp.');
      return;
    }

    if (config.id === 'blood_pressure') {
      const sys = parseInt(systolic, 10);
      const dia = parseInt(diastolic, 10);
      if (isNaN(sys) || isNaN(dia) || sys <= 0 || dia <= 0) {
        setError('Enter valid systolic and diastolic values.');
        return;
      }
      const reading: BloodPressureReading = {
        id: makeId(),
        parameterId: 'blood_pressure',
        timestamp,
        systolic: sys,
        diastolic: dia,
        notes: notes || undefined,
      };
      onAdd(reading);
      setSystolic('');
      setDiastolic('');
      setNotes('');
      setTimestamp(format(new Date(), "yyyy-MM-dd'T'HH:mm"));
      return;
    }

    const num = parseFloat(rawValue);
    if (isNaN(num) || num < 0) {
      setError('Enter a valid positive number.');
      return;
    }

    let storedValue = num;
    if (useAlt && config.fromAltUnit) {
      storedValue = config.fromAltUnit(num);
    }

    const reading: SingleValueReading = {
      id: makeId(),
      parameterId: config.id as SingleValueReading['parameterId'],
      timestamp,
      value: storedValue,
      notes: notes || undefined,
    };
    onAdd(reading);
    setRawValue('');
    setNotes('');
    setTimestamp(format(new Date(), "yyyy-MM-dd'T'HH:mm"));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">Date &amp; Time</label>
        <input
          type="datetime-local"
          value={timestamp}
          onChange={(e) => setTimestamp(e.target.value)}
          className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      {config.id === 'blood_pressure' ? (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Systolic (mmHg)</label>
            <input
              type="number"
              value={systolic}
              onChange={(e) => setSystolic(e.target.value)}
              placeholder="120"
              min="50"
              max="300"
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Diastolic (mmHg)</label>
            <input
              type="number"
              value={diastolic}
              onChange={(e) => setDiastolic(e.target.value)}
              placeholder="80"
              min="30"
              max="200"
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
        </div>
      ) : (
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">
            {config.label} ({unit})
          </label>
          <input
            type="number"
            value={rawValue}
            onChange={(e) => setRawValue(e.target.value)}
            placeholder={`Enter value in ${unit}`}
            step="0.1"
            min="0"
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">Notes (optional)</label>
        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any notes..."
          className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex gap-3 pt-1">
        <button
          type="submit"
          className="flex-1 bg-indigo-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          Save Reading
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 border border-slate-200 text-slate-600 rounded-lg py-2 text-sm font-medium hover:bg-slate-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
