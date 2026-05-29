export type ParameterId =
  | 'blood_pressure'
  | 'heart_rate'
  | 'blood_glucose'
  | 'weight'
  | 'temperature'
  | 'spo2'
  | 'sleep'
  | 'water';

export interface BloodPressureReading {
  id: string;
  parameterId: 'blood_pressure';
  timestamp: string;
  systolic: number;
  diastolic: number;
  notes?: string;
}

export interface SingleValueReading {
  id: string;
  parameterId: Exclude<ParameterId, 'blood_pressure'>;
  timestamp: string;
  value: number;
  notes?: string;
}

export type Reading = BloodPressureReading | SingleValueReading;

export type StatusLevel = 'normal' | 'warning' | 'danger' | 'neutral';

export interface ParameterConfig {
  id: ParameterId;
  label: string;
  icon: string;
  unit: string;
  altUnit?: string;
  altUnitLabel?: string;
  description: string;
  getStatus: (reading: Reading) => StatusLevel;
  toAltUnit?: (value: number) => number;
  fromAltUnit?: (value: number) => number;
  formatValue: (reading: Reading, useAlt?: boolean) => string;
  chartConfig?: {
    dataKey?: string;
    dataKey2?: string;
    domain?: [number | 'auto', number | 'auto'];
    referenceLines?: { y: number; label: string; color: string }[];
  };
}

export interface UnitPreferences {
  weight: 'kg' | 'lbs';
  temperature: 'C' | 'F';
  water: 'glasses' | 'ml';
}

export interface AppState {
  view: 'dashboard' | 'detail' | 'add';
  activeParameter: ParameterId | null;
}
