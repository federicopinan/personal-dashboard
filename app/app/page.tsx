import Dashboard from './Dashboard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Workspace · builderOS',
}

export default function AppWorkspacePage() {
  return <Dashboard userId="me" />
}
