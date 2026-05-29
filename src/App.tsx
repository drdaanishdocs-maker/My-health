import { useState } from 'react';
import type { ParameterId } from './types';
import { useHealthData } from './hooks/useHealthData';
import { Dashboard } from './components/Dashboard';
import { ParameterDetail } from './components/ParameterDetail';
import { CONFIG_MAP } from './parameterConfig';

export default function App() {
  const { readings, prefs, addReading, deleteReading, getForParameter, updatePrefs } =
    useHealthData();
  const [activeParam, setActiveParam] = useState<ParameterId | null>(null);

  if (activeParam) {
    const config = CONFIG_MAP[activeParam];
    return (
      <ParameterDetail
        config={config}
        readings={getForParameter(activeParam)}
        prefs={prefs}
        onAdd={addReading}
        onDelete={deleteReading}
        onUpdatePrefs={updatePrefs}
        onBack={() => setActiveParam(null)}
      />
    );
  }

  return (
    <Dashboard
      readings={readings}
      prefs={prefs}
      onSelectParameter={setActiveParam}
    />
  );
}
