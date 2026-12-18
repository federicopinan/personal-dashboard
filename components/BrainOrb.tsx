'use client'

import type { CSSProperties } from 'react'

export type OrbTone = 'ice' | 'emerald' | 'amber' | 'cobalt' | 'slate'

const TONES: Record<
  OrbTone,
  { highlight: string; mid: string; deep: string; glow: string; eye: string }
> = {
  ice: {
    highlight: '#FFFFFF',
    mid: '#D2E4FF',
    deep: '#3B6FD8',
    glow: 'rgba(138, 180, 255, 0.42)',
    eye: '#18243E',
  },
  emerald: {
    highlight: '#ECFDF5',
    mid: '#6EE7B7',
    deep: '#0F5132',
    glow: 'rgba(52, 211, 153, 0.38)',
    eye: '#062619',
  },
  amber: {
    highlight: '#FFFBEB',
    mid: '#FBBF24',
    deep: '#92400E',
    glow: 'rgba(245, 158, 11, 0.38)',
    eye: '#2E1605',
  },
  cobalt: {
    highlight: '#EFF6FF',
    mid: '#60A5FA',
    deep: '#1E3A8A',
    glow: 'rgba(96, 165, 250, 0.38)',
    eye: '#0B1A3B',
  },
  slate: {
    highlight: '#F8FAFC',
    mid: '#CBD5E1',
    deep: '#334155',
    glow: 'rgba(148, 163, 184, 0.32)',
    eye: '#0F172A',
  },
}

interface BrainOrbProps {
  size?: number
  tone?: OrbTone
  pulse?: boolean
  showEyes?: boolean
  className?: string
  style?: CSSProperties
}

export default function BrainOrb({
  size = 56,
  tone = 'ice',
  pulse = true,
  showEyes = true,
  className,
  style,
}: BrainOrbProps) {
  const palette = TONES[tone]
  const eyesVisible = showEyes && size >= 18

  return (
    <span
      className={className}
      aria-hidden="true"
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: '50%',
        flexShrink: 0,
        background: `radial-gradient(circle at 32% 28%, ${palette.highlight} 0%, ${palette.mid} 42%, ${palette.deep} 100%)`,
        boxShadow: `0 0 ${Math.round(size * 0.42)}px ${palette.glow}, inset 0 -${Math.max(2, Math.round(size * 0.12))}px ${Math.round(size * 0.24)}px rgba(0,0,0,0.38), inset 0 2px ${Math.round(size * 0.18)}px rgba(255,255,255,0.65)`,
        animation: pulse ? 'builderOrbFloat 5.4s ease-in-out infinite' : undefined,
        ...style,
      }}
    >
      {eyesVisible && (
        <svg
          width={Math.round(size * 0.46)}
          height={Math.round(size * 0.24)}
          viewBox="0 0 28 14"
          fill="none"
          style={{ marginTop: Math.round(size * 0.04) }}
        >
          <path
            d="M4 9.5C5.2 5.2 9.4 5.2 10.6 9.5"
            stroke={palette.eye}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M17.4 9.5C18.6 5.2 22.8 5.2 24 9.5"
            stroke={palette.eye}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      )}
    </span>
  )
}
