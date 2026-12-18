import LandingPage from './landing/LandingPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'builderOS — Your whole system on one screen',
  description: 'One local-first brain that weighs your goals, and dedicated workspaces for training, fuel, recovery, focus, and finance.',
}

export default function Page() {
  return <LandingPage />
}
