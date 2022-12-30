import clsx from 'clsx';
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from 'lucide-react';

import { describeWeather, type WeatherGroup } from '../weatherCodes';

/** lucide-react 0.104 does not export an icon component type yet. */
type LucideIcon = typeof Cloud;

const ICONS: Record<WeatherGroup, { day: LucideIcon; night: LucideIcon; tint: string }> = {
  clear: { day: Sun, night: Moon, tint: 'text-yellow-300' },
  partly: { day: CloudSun, night: CloudMoon, tint: 'text-amber-200' },
  cloudy: { day: Cloud, night: Cloud, tint: 'text-slate-200' },
  fog: { day: CloudFog, night: CloudFog, tint: 'text-slate-200' },
  drizzle: { day: CloudDrizzle, night: CloudDrizzle, tint: 'text-sky-200' },
  rain: { day: CloudRain, night: CloudRain, tint: 'text-sky-300' },
  snow: { day: CloudSnow, night: CloudSnow, tint: 'text-white' },
  storm: { day: CloudLightning, night: CloudLightning, tint: 'text-violet-200' },
};

type WeatherIconProps = {
  code: number;
  isDay?: boolean;
  className?: string;
  /** Decorative by default; pass `labelled` when the icon is the only description. */
  labelled?: boolean;
};

export function WeatherIcon({ code, isDay = true, className, labelled = false }: WeatherIconProps) {
  const condition = describeWeather(code);
  const { day, night, tint } = ICONS[condition.group];
  const Icon = isDay ? day : night;

  return (
    <Icon
      className={clsx(tint, className)}
      strokeWidth={1.75}
      aria-hidden={labelled ? undefined : true}
      aria-label={labelled ? condition.label : undefined}
      role={labelled ? 'img' : undefined}
    />
  );
}
