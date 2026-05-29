import type { ParameterConfig, StatusLevel, BloodPressureReading, SingleValueReading } from './types';

function bpStatus(r: BloodPressureReading): StatusLevel {
  const { systolic, diastolic } = r;
  if (systolic >= 180 || diastolic >= 120) return 'danger';
  if (systolic >= 130 || diastolic >= 80) return 'warning';
  if (systolic < 90 || diastolic < 60) return 'warning';
  return 'normal';
}

function hrStatus(value: number): StatusLevel {
  if (value < 50 || value > 130) return 'danger';
  if (value < 60 || value > 100) return 'warning';
  return 'normal';
}

function glucoseStatus(value: number): StatusLevel {
  if (value < 70 || value >= 126) return 'danger';
  if (value >= 100) return 'warning';
  return 'normal';
}

function weightStatus(_value: number): StatusLevel {
  return 'neutral';
}

function tempStatus(valueC: number): StatusLevel {
  if (valueC < 35.0 || valueC > 39.0) return 'danger';
  if (valueC < 36.1 || valueC > 37.2) return 'warning';
  return 'normal';
}

function spo2Status(value: number): StatusLevel {
  if (value < 90) return 'danger';
  if (value < 95) return 'warning';
  return 'normal';
}

function sleepStatus(value: number): StatusLevel {
  if (value < 5 || value > 11) return 'danger';
  if (value < 7 || value > 9) return 'warning';
  return 'normal';
}

function waterStatus(value: number): StatusLevel {
  if (value < 3) return 'danger';
  if (value < 6) return 'warning';
  return 'normal';
}

export const PARAMETER_CONFIGS: ParameterConfig[] = [
  {
    id: 'blood_pressure',
    label: 'Blood Pressure',
    icon: '🫀',
    unit: 'mmHg',
    description: 'Systolic / Diastolic pressure',
    getStatus: (r) => bpStatus(r as BloodPressureReading),
    formatValue: (r, _useAlt) => {
      const bp = r as BloodPressureReading;
      return `${bp.systolic}/${bp.diastolic}`;
    },
    chartConfig: {
      dataKey: 'systolic',
      dataKey2: 'diastolic',
      domain: [50, 200],
      referenceLines: [
        { y: 120, label: 'Sys Normal', color: '#10b981' },
        { y: 130, label: 'Sys High', color: '#f59e0b' },
        { y: 80, label: 'Dia High', color: '#f59e0b' },
      ],
    },
  },
  {
    id: 'heart_rate',
    label: 'Heart Rate',
    icon: '💓',
    unit: 'BPM',
    description: 'Beats per minute',
    getStatus: (r) => hrStatus((r as SingleValueReading).value),
    formatValue: (r) => `${(r as SingleValueReading).value}`,
    chartConfig: {
      domain: [30, 180],
      referenceLines: [
        { y: 60, label: 'Min Normal', color: '#10b981' },
        { y: 100, label: 'Max Normal', color: '#10b981' },
      ],
    },
  },
  {
    id: 'blood_glucose',
    label: 'Blood Glucose',
    icon: '🩸',
    unit: 'mg/dL',
    description: 'Fasting blood glucose',
    getStatus: (r) => glucoseStatus((r as SingleValueReading).value),
    formatValue: (r) => `${(r as SingleValueReading).value}`,
    chartConfig: {
      domain: [40, 300],
      referenceLines: [
        { y: 70, label: 'Min Normal', color: '#10b981' },
        { y: 100, label: 'Prediabetes', color: '#f59e0b' },
        { y: 126, label: 'Diabetes', color: '#ef4444' },
      ],
    },
  },
  {
    id: 'weight',
    label: 'Weight',
    icon: '⚖️',
    unit: 'kg',
    altUnit: 'lbs',
    altUnitLabel: 'lbs',
    description: 'Body weight',
    getStatus: (r) => weightStatus((r as SingleValueReading).value),
    toAltUnit: (kg) => Math.round(kg * 2.20462 * 10) / 10,
    fromAltUnit: (lbs) => Math.round((lbs / 2.20462) * 10) / 10,
    formatValue: (r, useAlt) => {
      const val = (r as SingleValueReading).value;
      return useAlt ? `${Math.round(val * 2.20462 * 10) / 10}` : `${val}`;
    },
    chartConfig: { domain: ['auto', 'auto'] },
  },
  {
    id: 'temperature',
    label: 'Body Temp',
    icon: '🌡️',
    unit: '°C',
    altUnit: '°F',
    altUnitLabel: '°F',
    description: 'Body temperature',
    getStatus: (r) => tempStatus((r as SingleValueReading).value),
    toAltUnit: (c) => Math.round((c * 9 / 5 + 32) * 10) / 10,
    fromAltUnit: (f) => Math.round(((f - 32) * 5 / 9) * 10) / 10,
    formatValue: (r, useAlt) => {
      const val = (r as SingleValueReading).value;
      return useAlt ? `${Math.round((val * 9 / 5 + 32) * 10) / 10}` : `${val}`;
    },
    chartConfig: {
      domain: [34, 42],
      referenceLines: [
        { y: 36.1, label: 'Min Normal', color: '#10b981' },
        { y: 37.2, label: 'Max Normal', color: '#10b981' },
        { y: 38.0, label: 'Fever', color: '#f59e0b' },
      ],
    },
  },
  {
    id: 'spo2',
    label: 'SpO₂',
    icon: '🫁',
    unit: '%',
    description: 'Blood oxygen saturation',
    getStatus: (r) => spo2Status((r as SingleValueReading).value),
    formatValue: (r) => `${(r as SingleValueReading).value}`,
    chartConfig: {
      domain: [80, 100],
      referenceLines: [
        { y: 95, label: 'Normal', color: '#10b981' },
        { y: 90, label: 'Low', color: '#ef4444' },
      ],
    },
  },
  {
    id: 'sleep',
    label: 'Sleep',
    icon: '😴',
    unit: 'hrs',
    description: 'Sleep duration',
    getStatus: (r) => sleepStatus((r as SingleValueReading).value),
    formatValue: (r) => `${(r as SingleValueReading).value}`,
    chartConfig: {
      domain: [0, 14],
      referenceLines: [
        { y: 7, label: 'Min Target', color: '#10b981' },
        { y: 9, label: 'Max Target', color: '#10b981' },
      ],
    },
  },
  {
    id: 'water',
    label: 'Water Intake',
    icon: '💧',
    unit: 'glasses',
    altUnit: 'ml',
    altUnitLabel: 'ml',
    description: 'Daily water intake',
    getStatus: (r) => waterStatus((r as SingleValueReading).value),
    toAltUnit: (glasses) => Math.round(glasses * 250),
    fromAltUnit: (ml) => Math.round((ml / 250) * 10) / 10,
    formatValue: (r, useAlt) => {
      const val = (r as SingleValueReading).value;
      return useAlt ? `${Math.round(val * 250)}` : `${val}`;
    },
    chartConfig: {
      domain: [0, 16],
      referenceLines: [{ y: 8, label: 'Daily Target', color: '#10b981' }],
    },
  },
];

export const CONFIG_MAP = Object.fromEntries(
  PARAMETER_CONFIGS.map((c) => [c.id, c])
) as Record<string, ParameterConfig>;
