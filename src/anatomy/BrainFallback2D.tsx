export interface FallbackRegion {
  key: string;
  label: string;
  query: string;
  color: string;
  path: string;
  lx: number;
  ly: number;
}

const REGIONS: FallbackRegion[] = [
  {
    key: 'frontal',
    label: 'Lóbulo frontal',
    query: 'Frontal',
    color: '#398BFF',
    path: 'M 105 185 C 92 122, 138 68, 212 58 L 222 146 L 164 166 Z',
    lx: 158,
    ly: 118,
  },
  {
    key: 'parietal',
    label: 'Lóbulo parietal',
    query: 'Parietal',
    color: '#30D5FF',
    path: 'M 212 58 C 280 54, 338 82, 362 128 L 296 168 L 222 146 Z',
    lx: 282,
    ly: 108,
  },
  {
    key: 'occipital',
    label: 'Lóbulo occipital',
    query: 'Occipital',
    color: '#905CFF',
    path: 'M 362 128 C 392 162, 386 218, 344 236 L 296 208 L 296 168 Z',
    lx: 344,
    ly: 186,
  },
  {
    key: 'temporal',
    label: 'Lóbulo temporal',
    query: 'Temporal',
    color: '#2DD4BF',
    path: 'M 164 166 L 222 146 L 296 168 L 296 218 C 242 238, 178 228, 152 198 Z',
    lx: 226,
    ly: 196,
  },
  {
    key: 'deep',
    label: 'Hipocampo / Tálamo',
    query: 'Hippocampus',
    color: '#FBBF24',
    path: 'M 205 154 C 228 136, 266 138, 276 164 C 258 178, 224 176, 205 154 Z',
    lx: 242,
    ly: 159,
  },
  {
    key: 'cerebellum',
    label: 'Cerebelo',
    query: 'Cerebellum',
    color: '#F472B6',
    path: 'M 268 232 C 304 224, 348 242, 338 274 C 316 296, 268 288, 256 262 Z',
    lx: 300,
    ly: 263,
  },
  {
    key: 'brainstem',
    label: 'Tronco encefálico',
    query: 'Pons',
    color: '#A78BFA',
    path: 'M 224 226 L 256 232 L 266 298 L 236 306 L 222 256 Z',
    lx: 242,
    ly: 274,
  },
];

export function BrainFallback2D({
  onSelectQuery,
  activeLabel,
  examMode = false,
  reason,
  hideFooter = false,
}: {
  onSelectQuery?: (query: string) => void;
  activeLabel?: string;
  examMode?: boolean;
  reason?: string;
  hideFooter?: boolean;
}) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: hideFooter ? '12px 16px 6px' : 16,
        color: '#F5F7FA',
      }}
    >
      <svg
        viewBox="56 36 368 282"
        style={{ width: '100%', maxWidth: 460, height: 'auto', maxHeight: hideFooter ? '100%' : '82%' }}
        role="img"
        aria-label="Vista lateral esquemática bidimensional del encéfalo humano"
      >
        {REGIONS.map((r) => {
          const isActive = activeLabel?.toLowerCase().includes(r.key);
          return (
            <g
              key={r.key}
              style={{ cursor: onSelectQuery ? 'pointer' : 'default' }}
              onClick={() => onSelectQuery?.(r.query)}
              tabIndex={onSelectQuery ? 0 : -1}
              role={onSelectQuery ? 'button' : undefined}
              aria-label={r.label}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && onSelectQuery) {
                  e.preventDefault();
                  onSelectQuery(r.query);
                }
              }}
            >
              <path
                d={r.path}
                fill={r.color}
                fillOpacity={isActive ? 0.62 : 0.3}
                stroke={r.color}
                strokeWidth={isActive ? 2.8 : 1.4}
              />
              {!examMode && (
                <text
                  x={r.lx}
                  y={r.ly}
                  textAnchor="middle"
                  fill="#F5F7FA"
                  fontSize="9.6"
                  fontWeight="600"
                  style={{
                    pointerEvents: 'none',
                    paintOrder: 'stroke',
                    stroke: 'rgba(5, 7, 13, 0.88)',
                    strokeWidth: 3.2,
                    strokeLinejoin: 'round',
                  }}
                >
                  {r.label}
                </text>
              )}
            </g>
          );
        })}
        <text x="82" y="298" fill="#9CA9BC" fontSize="9.5">
          Anterior
        </text>
        <text x="366" y="298" fill="#9CA9BC" fontSize="9.5">
          Posterior
        </text>
      </svg>
      {!hideFooter && (
        <div style={{ fontSize: '0.75rem', color: '#9CA9BC', textAlign: 'center', marginTop: 6 }}>
          {reason ?? 'Alternativa 2D esquemática interactiva (Cat. C). Haz clic en una región para inspeccionarla.'}
        </div>
      )}
    </div>
  );
}
