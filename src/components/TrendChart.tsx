import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { format } from 'date-fns';
import type { Reading, ParameterConfig } from '../types';
import type { BloodPressureReading, SingleValueReading } from '../types';

interface Props {
  readings: Reading[];
  config: ParameterConfig;
  useAltUnit?: boolean;
}

export function TrendChart({ readings, config, useAltUnit }: Props) {
  if (readings.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 text-slate-400 text-sm">
        No data yet — add a reading to see your trend.
      </div>
    );
  }

  const data = readings.map((r) => {
    const date = format(new Date(r.timestamp), 'MMM d');
    if (config.id === 'blood_pressure') {
      const bp = r as BloodPressureReading;
      return { date, systolic: bp.systolic, diastolic: bp.diastolic };
    }
    const sv = r as SingleValueReading;
    let value = sv.value;
    if (useAltUnit && config.toAltUnit) value = config.toAltUnit(value);
    return { date, value };
  });

  const chartCfg = config.chartConfig ?? {};
  const domain = chartCfg.domain ?? ['auto', 'auto'];

  const unitLabel = useAltUnit && config.altUnit ? config.altUnit : config.unit;

  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11, fill: '#64748b' }}
          tickLine={false}
        />
        <YAxis
          domain={domain as [number | 'auto', number | 'auto']}
          tick={{ fontSize: 11, fill: '#64748b' }}
          tickLine={false}
          axisLine={false}
          unit={` ${unitLabel}`}
          width={60}
        />
        <Tooltip
          contentStyle={{
            background: '#fff',
            border: '1px solid #e2e8f0',
            borderRadius: 8,
            fontSize: 12,
          }}
          formatter={(value, name) => [
            `${value ?? ''} ${unitLabel}`,
            name === 'systolic' ? 'Systolic' : name === 'diastolic' ? 'Diastolic' : config.label,
          ]}
        />
        {(chartCfg.referenceLines ?? []).map((rl) => (
          <ReferenceLine
            key={rl.y}
            y={rl.y}
            stroke={rl.color}
            strokeDasharray="4 4"
            label={{ value: rl.label, fontSize: 10, fill: rl.color, position: 'insideTopRight' }}
          />
        ))}
        {config.id === 'blood_pressure' ? (
          <>
            <Line
              type="monotone"
              dataKey="systolic"
              stroke="#6366f1"
              strokeWidth={2}
              dot={{ r: 3, fill: '#6366f1' }}
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="diastolic"
              stroke="#a78bfa"
              strokeWidth={2}
              dot={{ r: 3, fill: '#a78bfa' }}
              activeDot={{ r: 5 }}
            />
          </>
        ) : (
          <Line
            type="monotone"
            dataKey="value"
            stroke="#6366f1"
            strokeWidth={2}
            dot={{ r: 3, fill: '#6366f1' }}
            activeDot={{ r: 5 }}
          />
        )}
      </LineChart>
    </ResponsiveContainer>
  );
}
