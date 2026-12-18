'use client'

import type { CSSProperties } from 'react'

interface BuilderLogoProps {
  size?: 'sm' | 'md' | 'lg'
  showWordmark?: boolean
  className?: string
  style?: CSSProperties
}

const SIZES = {
  sm: { icon: 20, font: 15, gap: 8 },
  md: { icon: 24, font: 18, gap: 10 },
  lg: { icon: 32, font: 24, gap: 12 },
} as const

export default function BuilderLogo({
  size = 'md',
  showWordmark = true,
  className,
  style,
}: BuilderLogoProps) {
  const dim = SIZES[size]
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: dim.gap,
        lineHeight: 1,
        ...style,
      }}
    >
      <svg
        width={dim.icon}
        height={dim.icon}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6 8.5C6 7.67 6.67 7 7.5 7H24.5C25.33 7 26 7.67 26 8.5V11.2C26 12.03 25.33 12.7 24.5 12.7H11.8L6 16.5V8.5Z"
          fill="#F5F7FA"
        />
        <path
          d="M6 19.3C6 18.47 6.67 17.8 7.5 17.8H19.5C20.33 17.8 21 18.47 21 19.3V22C21 22.83 20.33 23.5 19.5 23.5H11.5L6 26.8V19.3Z"
          fill="#8AB4FF"
        />
        <circle cx="24.2" cy="20.6" r="2.6" fill="#8AB4FF" fillOpacity="0.9" />
      </svg>
      {showWordmark && (
        <span
          style={{
            fontFamily: 'var(--font-geist), var(--font-inter), sans-serif',
            fontSize: dim.font,
            fontWeight: 600,
            letterSpacing: '-0.03em',
            color: '#F5F7FA',
          }}
        >
          builder<span style={{ color: '#8AB4FF' }}>OS</span>
        </span>
      )}
    </span>
  )
}
