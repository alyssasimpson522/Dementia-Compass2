import React, { useId } from 'react';
import { Sparkles } from 'lucide-react';

interface ProgressCompassProps {
  completed: number;
  total: number;
  size?: 'sm' | 'md' | 'lg';
  accent?: 'sky' | 'aqua' | 'violet';
  caption?: string;
}

export const ProgressCompass: React.FC<ProgressCompassProps> = ({
  completed,
  total,
  size = 'sm',
  accent = 'sky',
  caption,
}) => {
  const uid = useId().replace(/:/g, '');
  const safeTotal = Math.max(total, 1);
  const clamped = Math.min(Math.max(completed, 0), safeTotal);
  const ratio = clamped / safeTotal;
  const isComplete = clamped === safeTotal;

  // Sweep 270° clockwise from East (90°) through South (180°) & West (270°) to True North (360°)
  const startDeg = 90;
  const sweepDeg = ratio * 270;
  const needleDeg = startDeg + sweepDeg;

  const boxPx = size === 'lg' ? 116 : size === 'md' ? 84 : 60;
  const cx = 60;
  const cy = 60;
  const rimR = 46;

  const polarToXY = (deg: number, radius: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad),
    };
  };

  const arcStart = polarToXY(startDeg, rimR);
  const arcEnd = polarToXY(needleDeg, rimR);
  const largeArcFlag = sweepDeg > 180 ? 1 : 0;
  const progressArcPath =
    sweepDeg > 0
      ? `M ${arcStart.x.toFixed(2)} ${arcStart.y.toFixed(2)} A ${rimR} ${rimR} 0 ${largeArcFlag} 1 ${arcEnd.x.toFixed(2)} ${arcEnd.y.toFixed(2)}`
      : '';

  const palette = {
    sky: isComplete
      ? { from: '#34d399', via: '#0ea5e9', to: '#6366f1', arrow: '#059669', face: '#f0fdf4' }
      : { from: '#38bdf8', via: '#0ea5e9', to: '#6366f1', arrow: '#0284c7', face: '#f0f9ff' },
    aqua: isComplete
      ? { from: '#34d399', via: '#06b6d4', to: '#3b82f6', arrow: '#059669', face: '#ecfeff' }
      : { from: '#22d3ee', via: '#0ea5e9', to: '#3b82f6', arrow: '#0891b2', face: '#ecfeff' },
    violet: isComplete
      ? { from: '#34d399', via: '#38bdf8', to: '#8b5cf6', arrow: '#059669', face: '#eef2ff' }
      : { from: '#60a5fa', via: '#6366f1', to: '#8b5cf6', arrow: '#4f46e5', face: '#eef2ff' },
  }[accent];

  // Degree tick marks every 30°
  const ticks = Array.from({ length: 12 }, (_, idx) => {
    const deg = idx * 30;
    const isCardinal = idx % 3 === 0;
    const inner = polarToXY(deg, isCardinal ? 38 : 41);
    const outer = polarToXY(deg, 45);
    return { deg, isCardinal, inner, outer };
  });

  return (
    <div
      className="relative inline-flex flex-col items-center justify-center shrink-0 select-none pb-2"
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={safeTotal}
    >
      <div
        className="relative flex items-center justify-center"
        style={{ width: boxPx, height: boxPx }}
      >
        <svg
          width={boxPx}
          height={boxPx}
          viewBox="0 0 120 120"
          className="overflow-visible"
        >
          <defs>
            <linearGradient id={`compassGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={palette.from} />
              <stop offset="55%" stopColor={palette.via} />
              <stop offset="100%" stopColor={palette.to} />
            </linearGradient>
            <radialGradient id={`compassFace-${uid}`} cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor={palette.face} />
            </radialGradient>
            <filter id={`compassGlow-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle rotating dotted outer orbit */}
          <circle
            cx={cx}
            cy={cy}
            r={55}
            fill="none"
            stroke={isComplete ? '#6ee7b7' : '#bae6fd'}
            strokeWidth={size === 'lg' ? 1.75 : 1.5}
            strokeDasharray="2.5 6.5"
            strokeLinecap="round"
            className="origin-center animate-[spin_28s_linear_infinite]"
            opacity={0.9}
          />

          {/* Compass dial background */}
          <circle
            cx={cx}
            cy={cy}
            r={rimR}
            fill={`url(#compassFace-${uid})`}
            stroke="#e0f2fe"
            strokeWidth={7}
          />

          {/* Progress arc sweeping clockwise toward True North */}
          {progressArcPath && (
            <path
              d={progressArcPath}
              fill="none"
              stroke={`url(#compassGrad-${uid})`}
              strokeWidth={7}
              strokeLinecap="round"
              filter={`url(#compassGlow-${uid})`}
            />
          )}

          {/* Tick marks around compass face */}
          {ticks.map((t) => (
            <line
              key={t.deg}
              x1={t.inner.x}
              y1={t.inner.y}
              x2={t.outer.x}
              y2={t.outer.y}
              stroke={t.deg === 0 ? palette.arrow : t.isCardinal ? '#7dd3fc' : '#bae6fd'}
              strokeWidth={t.deg === 0 ? 2.6 : t.isCardinal ? 2 : 1.2}
              strokeLinecap="round"
            />
          ))}

          {/* Cardinal letters (larger & crisp on lg/md) */}
          {size !== 'sm' && (
            <g fontWeight="800" textAnchor="middle" fontSize="10">
              <text
                x={cx}
                y={29}
                fill={isComplete ? '#059669' : palette.arrow}
              >
                N
              </text>
              <text x={91} y={63.5} fill="#94a3b8" fontSize="8.5">
                E
              </text>
              <text x={cx} y={96} fill="#94a3b8" fontSize="8.5">
                S
              </text>
              <text x={29} y={63.5} fill="#94a3b8" fontSize="8.5">
                W
              </text>
            </g>
          )}

          {/* Rotating Compass Arrow / Needle */}
          <g
            style={{
              transform: `rotate(${needleDeg}deg)`,
              transformOrigin: `${cx}px ${cy}px`,
              transition: 'transform 700ms cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            {/* South tail */}
            <polygon
              points={`${cx},88 ${cx + 6},${cy} ${cx - 6},${cy}`}
              fill="#cbd5e1"
              opacity={0.75}
            />
            {/* North pointer arrow */}
            <polygon
              points={`${cx},22 ${cx + 7.5},${cy} ${cx - 7.5},${cy}`}
              fill={palette.arrow}
            />
            {/* Crisp split facet highlight on left half of arrow */}
            <polygon
              points={`${cx},22 ${cx},${cy} ${cx - 7.5},${cy}`}
              fill="#ffffff"
              opacity={0.28}
            />
            {/* Center pivot jewel */}
            <circle
              cx={cx}
              cy={cy}
              r={size === 'lg' ? 6.5 : 7}
              fill="#ffffff"
              stroke={palette.arrow}
              strokeWidth={3}
            />
          </g>
        </svg>

        {/* Celebratory star at True North on 100% completion */}
        {isComplete && (
          <span
            className={`absolute -top-1 -right-1 rounded-full bg-gradient-to-tr from-emerald-400 to-sky-500 text-white flex items-center justify-center shadow-sm ring-2 ring-white ${
              size === 'lg' ? 'w-6 h-6' : 'w-4 h-4'
            }`}
            aria-hidden="true"
          >
            <Sparkles className={size === 'lg' ? 'w-3.5 h-3.5' : 'w-2.5 h-2.5'} />
          </span>
        )}
      </div>

      {/* Crisp fraction pill nestled neatly under the compass dial */}
      <div
        className={`-mt-2.5 relative z-10 inline-flex items-center gap-1 rounded-full bg-white border shadow-2xs font-extrabold tracking-tight ${
          isComplete
            ? 'border-emerald-300 text-emerald-800'
            : 'border-sky-200 text-slate-800'
        } ${
          size === 'lg'
            ? 'px-3 py-0.5 text-xs'
            : 'px-2 py-0.5 text-[10px]'
        }`}
      >
        <span>
          {clamped}
          <span className="text-sky-500 font-bold">/{safeTotal}</span>
        </span>
        {caption && (
          <span className="text-[9px] uppercase tracking-wider text-sky-700 font-bold">
            {caption}
          </span>
        )}
      </div>
    </div>
  );
};
