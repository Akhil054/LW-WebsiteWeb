import type { ProductScreenSpec } from '@/types/product';
import { cn } from '@/utils/cn';

const CHART_WIDTH = 320;
const CHART_HEIGHT = 96;

const toPoints = (values: number[]): string => {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const step = CHART_WIDTH / Math.max(values.length - 1, 1);
  return values
    .map((value, index) => {
      const x = index * step;
      const y = CHART_HEIGHT - 8 - ((value - min) / range) * (CHART_HEIGHT - 16);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
};

interface ProductScreenProps {
  screen: ProductScreenSpec;
  label: string;
  idSuffix: string;
  compact?: boolean;
  className?: string;
}

export const ProductScreen = ({
  screen,
  label,
  idSuffix,
  compact = false,
  className,
}: ProductScreenProps) => {
  const points = toPoints(screen.chart);
  const gradientId = `screen-fill-${idSuffix}`;

  return (
    <div className={cn('relative', className)}>
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2rem] bg-brand-gradient opacity-15 blur-3xl"
      />
      <div
        role="img"
        aria-label={label}
        className="relative overflow-hidden rounded-panel border border-white/10 bg-white text-text shadow-glow"
      >
        <div className="flex items-center gap-2 border-b border-border bg-surface-subtle px-4 py-3">
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="ml-3 truncate text-small font-semibold">{screen.title}</span>
        </div>
        <div className="grid grid-cols-1 gap-4 p-4 sm:p-5">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {screen.metrics.map((metric) => (
              <div
                key={metric.label}
                className="min-w-0 rounded-input border border-border p-2.5 sm:p-3"
              >
                <div className="truncate text-xs text-text-muted">{metric.label}</div>
                <div className="mt-1 font-heading text-base font-bold tabular-nums sm:text-xl">
                  {metric.value}
                </div>
                <div className="mt-0.5 truncate text-xs font-medium text-success">
                  {metric.trend}
                </div>
              </div>
            ))}
          </div>
          <svg
            viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
            className={cn('w-full', compact ? 'h-16' : 'h-24')}
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#4F46E5" stopOpacity="0.28" />
                <stop offset="1" stopColor="#4F46E5" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon
              points={`0,${CHART_HEIGHT} ${points} ${CHART_WIDTH},${CHART_HEIGHT}`}
              fill={`url(#${gradientId})`}
            />
            <polyline
              points={points}
              fill="none"
              stroke="#06B6D4"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
              strokeLinejoin="round"
            />
          </svg>
          {!compact && (
            <ul className="divide-y divide-border rounded-input border border-border">
              {screen.rows.map((row) => (
                <li key={row.label} className="flex items-center gap-3 px-3 py-2.5 text-small">
                  <span className="min-w-0 flex-1 truncate font-medium">{row.label}</span>
                  <span className="rounded-full bg-surface-tint px-2 py-0.5 text-xs font-semibold text-primary-hover">
                    {row.status}
                  </span>
                  <span className="w-20 text-right tabular-nums text-text-secondary">
                    {row.value}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
