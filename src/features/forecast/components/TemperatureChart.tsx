import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipProps,
} from 'recharts';
import { describeWeather } from '../weatherCodes';

export type ChartPoint = { label: string; temperature: number; code: number };

function ChartTooltip({ active, payload }: TooltipProps<number, string>) {
  const point = payload?.[0]?.payload as ChartPoint | undefined;
  if (!active || !point) return null;
  return (
    <div className="rounded-xl bg-slate-900/90 px-3 py-2 text-sm shadow-lg">
      <p className="font-semibold">
        {point.label} · {Math.round(point.temperature)}°
      </p>
      <p className="text-white/70">{describeWeather(point.code).label}</p>
    </div>
  );
}

/** Recharts is ~145 KB gzipped, so this lives in its own lazily loaded chunk. */
export default function TemperatureChart({ data }: { data: ChartPoint[] }) {
  const temperatures = data.map((point) => point.temperature);
  const min = Math.min(...temperatures);
  const max = Math.max(...temperatures);

  return (
    <figure className="mt-4 h-40">
      <figcaption className="sr-only">
        Temperature over the next 24 hours, between {Math.round(min)}° and {Math.round(max)}°.
      </figcaption>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="temperatureFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde68a" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#fde68a" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="label"
            interval={2}
            tick={{ fill: 'rgba(255,255,255,0.75)', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[Math.floor(min - 2), Math.ceil(max + 2)]}
            tick={{ fill: 'rgba(255,255,255,0.75)', fontSize: 12 }}
            tickFormatter={(value: number) => `${value}°`}
            axisLine={false}
            tickLine={false}
            width={40}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.3)' }} />
          <Area
            type="monotone"
            // Fill down to the bottom of the chart, not to 0°, which sits above sub-zero curves.
            baseValue="dataMin"
            dataKey="temperature"
            stroke="#fde68a"
            strokeWidth={2}
            fill="url(#temperatureFill)"
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </figure>
  );
}
