'use client';

import { useState } from 'react';

export interface Prize {
  label: string;
  value: number;
  weight: number;
}

const PRIZES: Prize[] = [
  { label: 'R$ 5',     value: 5,    weight: 0.0025 },
  { label: 'R$ 10',    value: 10,   weight: 0.0025 },
  { label: 'R$ 100',   value: 100,  weight: 0.0025 },
  { label: 'R$ 1.000', value: 1000, weight: 0.0025 },
  { label: 'R$ 5.000', value: 5000, weight: 99.99  },
];

// Visually equal segments — probability is handled separately in pickPrize()
const NUM = PRIZES.length;          // 5
const SEG = 360 / NUM;              // 72° each
const TOTAL_WEIGHT = 100;

// One distinct color per prize
const COLORS = ['#4ECDC4', '#FF6B6B', '#6C5CE7', '#F6842C', '#22c55e'];
const EMOJIS = ['🎉', '🎁', '✨', '💰', '🏆'];

const SIZE = 300;
const CX   = SIZE / 2;
const CY   = SIZE / 2;
const R    = SIZE / 2 - 14; // leave room for outer ring

function pickPrize(): number {
  const rand = Math.random() * TOTAL_WEIGHT;
  let cum = 0;
  for (let i = 0; i < PRIZES.length; i++) {
    cum += PRIZES[i].weight;
    if (rand < cum) return i;
  }
  return PRIZES.length - 1;
}

function toXY(angleDeg: number, radius: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: CX + radius * Math.cos(rad), y: CY + radius * Math.sin(rad) };
}

function slicePath(start: number, end: number): string {
  const s = toXY(start, R);
  const e = toXY(end, R);
  return `M ${CX} ${CY} L ${s.x} ${s.y} A ${R} ${R} 0 0 1 ${e.x} ${e.y} Z`;
}

interface Props { onClaim: (prize: Prize) => void; }

export default function PrizeWheel({ onClaim }: Props) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning]  = useState(false);
  const [hasSpun, setHasSpun]    = useState(false);
  const [wonPrize, setWonPrize]  = useState<Prize | null>(null);

  const handleSpin = () => {
    if (spinning || hasSpun) return;

    const idx    = pickPrize();
    const midDeg = idx * SEG + SEG / 2;                    // visual midpoint of winning segment
    const target = 5 * 360 + (360 - midDeg) % 360;        // rotate CW so midDeg lands at top pointer

    setSpinning(true);
    setRotation(target);

    setTimeout(() => {
      setSpinning(false);
      setHasSpun(true);
      setWonPrize(PRIZES[idx]);
      try {
        const stored = JSON.parse(localStorage.getItem('prvcy_credits') || '[]');
        stored.push({ value: PRIZES[idx].value, label: PRIZES[idx].label, date: new Date().toISOString() });
        localStorage.setItem('prvcy_credits', JSON.stringify(stored));
      } catch { /* ignore */ }
    }, 4400);
  };

  return (
    <div className="prize-wheel-wrapper">
      <p className="wheel-subtitle">Gire e descubra seu prêmio!</p>

      <div className="wheel-outer" style={{ width: SIZE + 20, height: SIZE + 20 }}>
        {/* Fixed pointer */}
        <div className="wheel-pointer-arrow" />

        {/* Rotating wheel */}
        <div
          className="wheel-spin-target"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? 'transform 4.4s cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'none',
          }}
        >
          <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} style={{ display: 'block' }}>

            {/* ── Segments ── */}
            {PRIZES.map((prize, i) => {
              const start  = i * SEG;
              const end    = start + SEG;
              const mid    = start + SEG / 2;

              // text: never upside-down
              const textRot = mid < 180 ? mid - 90 : mid - 90 + 180;

              const emojiPos = toXY(mid, R * 0.78);
              const labelPos = toXY(mid, R * 0.52);

              return (
                <g key={i}>
                  {/* Filled slice */}
                  <path
                    d={slicePath(start, end)}
                    fill={COLORS[i]}
                    stroke="#fff"
                    strokeWidth="3"
                  />

                  {/* Emoji near edge */}
                  <text
                    x={emojiPos.x} y={emojiPos.y}
                    textAnchor="middle" dominantBaseline="middle"
                    fontSize="18"
                    style={{ userSelect: 'none', pointerEvents: 'none' }}
                    transform={`rotate(${textRot}, ${emojiPos.x}, ${emojiPos.y})`}
                  >
                    {EMOJIS[i]}
                  </text>

                  {/* Prize label */}
                  <text
                    x={labelPos.x} y={labelPos.y}
                    textAnchor="middle" dominantBaseline="middle"
                    fill="#fff"
                    fontSize={prize.label.length > 6 ? '10' : '12'}
                    fontWeight="900"
                    style={{ userSelect: 'none', pointerEvents: 'none' }}
                    transform={`rotate(${textRot}, ${labelPos.x}, ${labelPos.y})`}
                  >
                    {prize.label}
                  </text>
                </g>
              );
            })}

            {/* ── Outer decorative ring ── */}
            <circle
              cx={CX} cy={CY} r={R + 5}
              fill="none"
              stroke="url(#goldRing)"
              strokeWidth="8"
            />
            <defs>
              <linearGradient id="goldRing" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%"   stopColor="#FFD700" />
                <stop offset="50%"  stopColor="#FFA500" />
                <stop offset="100%" stopColor="#FFD700" />
              </linearGradient>
            </defs>

            {/* ── Center hub ── */}
            <circle cx={CX} cy={CY} r={30} fill="#fff" stroke="#FFD700" strokeWidth="4" />
            <circle cx={CX} cy={CY} r={22} fill="#F6842C" />
            <text
              x={CX} y={CY + 1}
              textAnchor="middle" dominantBaseline="middle"
              fontSize="18"
              style={{ userSelect: 'none' }}
            >
              ⭐
            </text>
          </svg>
        </div>
      </div>

      {!hasSpun ? (
        <button className="btn-spin" onClick={handleSpin} disabled={spinning}>
          {spinning
            ? <><span className="spin-icon-anim">⟳</span>&nbsp;Girando...</>
            : '🎰 GIRAR A ROLETA!'}
        </button>
      ) : wonPrize ? (
        <div className="prize-result-box">
          <div className="prize-confetti-emoji">🎉</div>
          <p className="prize-won-label">Você ganhou</p>
          <div className="prize-won-value">{wonPrize.label}</div>
          <button className="btn-claim-prize" onClick={() => onClaim(wonPrize)}>
            Resgatar e Acessar Conteúdo
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              style={{ marginLeft: '8px', flexShrink: 0 }}>
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      ) : null}
    </div>
  );
}
