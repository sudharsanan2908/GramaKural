import React, { useId } from 'react';

interface PaiGaugeProps {
  score: number;
  outOfLabel?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export const PaiGauge: React.FC<PaiGaugeProps> = ({
  score,
  outOfLabel = '/ 100',
  ariaLabel,
  maxWidth = 220,
}) => {
  const gradId = useId();
  const clamped = Math.max(0, Math.min(100, score));
  const gaugeRadius = 82;
  const gaugeCx = 110;
  const gaugeCy = 104;
  const arcLength = Math.PI * gaugeRadius;
  const filledLength = (clamped / 100) * arcLength;
  const angleRad = Math.PI * (1 - clamped / 100);
  const indicatorX = gaugeCx + gaugeRadius * Math.cos(angleRad);
  const indicatorY = gaugeCy - gaugeRadius * Math.sin(angleRad);
  const needleX = gaugeCx + 60 * Math.cos(angleRad);
  const needleY = gaugeCy - 60 * Math.sin(angleRad);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 2 }}>
      <svg
        viewBox="0 0 220 124"
        style={{ width: '100%', maxWidth, height: 'auto', overflow: 'visible' }}
        role="img"
        aria-label={ariaLabel ?? `PAI Score: ${score} ${outOfLabel}`}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF71CD" />
            <stop offset="55%" stopColor="#8B93FF" />
            <stop offset="100%" stopColor="#5755FE" />
          </linearGradient>
        </defs>

        {/* Background semi-circle track */}
        <path
          d={`M ${gaugeCx - gaugeRadius} ${gaugeCy} A ${gaugeRadius} ${gaugeRadius} 0 0 1 ${gaugeCx + gaugeRadius} ${gaugeCy}`}
          fill="none"
          stroke="var(--sand)"
          strokeWidth="15"
          strokeLinecap="round"
        />

        {/* Progress semi-circle arc */}
        <path
          d={`M ${gaugeCx - gaugeRadius} ${gaugeCy} A ${gaugeRadius} ${gaugeRadius} 0 0 1 ${gaugeCx + gaugeRadius} ${gaugeCy}`}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="15"
          strokeLinecap="round"
          strokeDasharray={`${filledLength} ${arcLength}`}
        />

        {/* Indicator hand / needle */}
        <line
          x1={gaugeCx}
          y1={gaugeCy}
          x2={needleX}
          y2={needleY}
          stroke="var(--sage-darker)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx={gaugeCx} cy={gaugeCy} r="5.5" fill="var(--sage-darker)" />

        {/* Indicator marker dot on the arc */}
        <circle
          cx={indicatorX}
          cy={indicatorY}
          r="8"
          fill="var(--white)"
          stroke="var(--sage)"
          strokeWidth="3.5"
        />

        {/* Scale labels */}
        <text
          x={gaugeCx - gaugeRadius}
          y={gaugeCy + 18}
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="var(--ink-muted)"
        >
          0
        </text>
        <text
          x={gaugeCx + gaugeRadius}
          y={gaugeCy + 18}
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="var(--ink-muted)"
        >
          100
        </text>
      </svg>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: -8 }}>
        <span style={{ fontSize: '2.1rem', fontWeight: 700, color: 'var(--sage-darker)' }}>
          {score}
        </span>
        <span style={{ color: 'var(--ink-muted)', fontWeight: 600 }}>{outOfLabel}</span>
      </div>
    </div>
  );
};
