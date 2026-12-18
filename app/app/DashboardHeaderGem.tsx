'use client'

import BrainOrb from '@/components/BrainOrb'

interface DashboardHeaderGemProps {
  size?: number
  className?: string
}

export default function DashboardHeaderGem({
  size = 64,
  className,
}: DashboardHeaderGemProps) {
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <BrainOrb size={Math.min(size, 76)} tone="ice" />
    </div>
  )
}
