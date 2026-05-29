import type { Reading, ParameterId, UnitPreferences } from './types';
import { format, subDays } from 'date-fns';

const READINGS_KEY = 'health_readings';
const PREFS_KEY = 'health_unit_prefs';

export function loadReadings(): Reading[] {
  try {
    const raw = localStorage.getItem(READINGS_KEY);
    return raw ? (JSON.parse(raw) as Reading[]) : [];
  } catch {
    return [];
  }
}

export function saveReadings(readings: Reading[]): void {
  localStorage.setItem(READINGS_KEY, JSON.stringify(readings));
}

export function addReading(reading: Reading): Reading[] {
  const readings = loadReadings();
  const updated = [...readings, reading];
  saveReadings(updated);
  return updated;
}

export function deleteReading(id: string): Reading[] {
  const readings = loadReadings();
  const updated = readings.filter((r) => r.id !== id);
  saveReadings(updated);
  return updated;
}

export function getReadingsForParameter(parameterId: ParameterId): Reading[] {
  return loadReadings()
    .filter((r) => r.parameterId === parameterId)
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
}

export function loadPrefs(): UnitPreferences {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    return raw
      ? (JSON.parse(raw) as UnitPreferences)
      : { weight: 'kg', temperature: 'C', water: 'glasses' };
  } catch {
    return { weight: 'kg', temperature: 'C', water: 'glasses' };
  }
}

export function savePrefs(prefs: UnitPreferences): void {
  localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
}

function makeId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function ts(daysAgo: number, hour = 8): string {
  const d = subDays(new Date(), daysAgo);
  d.setHours(hour, 0, 0, 0);
  return format(d, "yyyy-MM-dd'T'HH:mm");
}

export function seedDemoData(): void {
  if (loadReadings().length > 0) return;

  const readings: Reading[] = [];

  for (let i = 13; i >= 0; i--) {
    readings.push({
      id: makeId(),
      parameterId: 'blood_pressure',
      timestamp: ts(i, 8),
      systolic: 115 + Math.round(Math.random() * 20),
      diastolic: 72 + Math.round(Math.random() * 12),
    });
    readings.push({
      id: makeId(),
      parameterId: 'heart_rate',
      timestamp: ts(i, 8),
      value: 65 + Math.round(Math.random() * 20),
    });
    readings.push({
      id: makeId(),
      parameterId: 'blood_glucose',
      timestamp: ts(i, 7),
      value: 85 + Math.round(Math.random() * 25),
    });
    readings.push({
      id: makeId(),
      parameterId: 'weight',
      timestamp: ts(i, 7),
      value: Math.round((72 + Math.random() * 1.5 - 0.75) * 10) / 10,
    });
    readings.push({
      id: makeId(),
      parameterId: 'temperature',
      timestamp: ts(i, 9),
      value: Math.round((36.5 + Math.random() * 0.8) * 10) / 10,
    });
    readings.push({
      id: makeId(),
      parameterId: 'spo2',
      timestamp: ts(i, 9),
      value: 95 + Math.round(Math.random() * 4),
    });
    readings.push({
      id: makeId(),
      parameterId: 'sleep',
      timestamp: ts(i, 7),
      value: Math.round((7 + Math.random() * 2 - 0.5) * 10) / 10,
    });
    readings.push({
      id: makeId(),
      parameterId: 'water',
      timestamp: ts(i, 20),
      value: 6 + Math.round(Math.random() * 4),
    });
  }

  saveReadings(readings);
}
