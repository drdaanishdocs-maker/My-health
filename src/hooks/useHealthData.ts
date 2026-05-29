import { useState, useCallback } from 'react';
import type { Reading, ParameterId, UnitPreferences } from '../types';
import {
  loadReadings,
  saveReadings,
  loadPrefs,
  savePrefs,
  seedDemoData,
} from '../storage';

seedDemoData();

export function useHealthData() {
  const [readings, setReadings] = useState<Reading[]>(() => loadReadings());
  const [prefs, setPrefs] = useState<UnitPreferences>(() => loadPrefs());

  const addReading = useCallback((reading: Reading) => {
    setReadings((prev) => {
      const updated = [...prev, reading];
      saveReadings(updated);
      return updated;
    });
  }, []);

  const deleteReading = useCallback((id: string) => {
    setReadings((prev) => {
      const updated = prev.filter((r) => r.id !== id);
      saveReadings(updated);
      return updated;
    });
  }, []);

  const getForParameter = useCallback(
    (parameterId: ParameterId) =>
      readings
        .filter((r) => r.parameterId === parameterId)
        .sort(
          (a, b) =>
            new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
        ),
    [readings]
  );

  const updatePrefs = useCallback((update: Partial<UnitPreferences>) => {
    setPrefs((prev) => {
      const updated = { ...prev, ...update };
      savePrefs(updated);
      return updated;
    });
  }, []);

  return { readings, prefs, addReading, deleteReading, getForParameter, updatePrefs };
}
