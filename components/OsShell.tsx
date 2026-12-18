'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import BuilderLogo from './BuilderLogo'
import { localDateKey } from '@/lib/localDate'
import styles from './OsShell.module.css'

interface OsShellProps {
  onOpenSettings?: () => void
  searchQuery?: string
  onSearchChange?: (value: string) => void
  children: ReactNode
}

export default function OsShell({
  onOpenSettings,
  searchQuery,
  onSearchChange,
  children,
}: OsShellProps) {
  const pathname = usePathname()
  const [counts, setCounts] = useState<{ notes: number | null; open: number | null; bookmarks: number | null }>({
    notes: null,
    open: null,
    bookmarks: null,
  })

  useEffect(() => {
    const readCounts = () => {
      let notes: number | null = null
      let open: number | null = null
      let bookmarks: number | null = null
      try {
        const saved = JSON.parse(localStorage.getItem('vitality:notes') || '[]')
        if (Array.isArray(saved)) notes = saved.length
      } catch {}
      try {
        const today = JSON.parse(localStorage.getItem(`vitality:tasks:${localDateKey(new Date())}`) || '[]')
        if (Array.isArray(today)) open = today.filter((t: { done?: boolean }) => !t.done).length
      } catch {}
      try {
        const savedBms = JSON.parse(localStorage.getItem('vitality:bookmarks') || '[]')
        if (Array.isArray(savedBms)) bookmarks = savedBms.length
      } catch {}
      setCounts({ notes, open, bookmarks })
    }
    readCounts()
    window.addEventListener('storage', readCounts)
    return () => window.removeEventListener('storage', readCounts)
  }, [])

  const isActive = (href: string) => pathname === href

  return (
    <div className={styles.frame}>
      <aside className={styles.sidebar} aria-label="Workspace navigation">
        <div className={styles.brandRow}>
          <Link href="/app" className={styles.brandLink}>
            <BuilderLogo size="sm" />
          </Link>
          <Link href="/" className={styles.landingChip} title="Landing page">
            Home
          </Link>
        </div>

        {onSearchChange && (
          <div className={styles.searchWrap}>
            <input
              type="search"
              value={searchQuery ?? ''}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Filter modules..."
              aria-label="Filter modules"
              className={styles.searchInput}
            />
          </div>
        )}

        <nav className={styles.nav}>
          <Link href="/app" className={`${styles.navItem} ${isActive('/app') ? styles.navActive : ''}`}>
            <span className={styles.navIcon} aria-hidden="true">⌘</span>
            <span>Workspace</span>
          </Link>
          <Link href="/mentor" className={`${styles.navItem} ${isActive('/mentor') ? styles.navActive : ''}`}>
            <span className={styles.navIcon} aria-hidden="true">◎</span>
            <span>Brain</span>
          </Link>
          <Link href="/tasks" className={`${styles.navItem} ${isActive('/tasks') ? styles.navActive : ''}`}>
            <span className={styles.navIcon} aria-hidden="true">✓</span>
            <span>Tasks</span>
            {counts.open !== null && <span className={styles.badge}>{counts.open}</span>}
          </Link>
          <Link href="/notes" className={`${styles.navItem} ${isActive('/notes') ? styles.navActive : ''}`}>
            <span className={styles.navIcon} aria-hidden="true">✎</span>
            <span>Notes</span>
            {counts.notes !== null && <span className={styles.badge}>{counts.notes}</span>}
          </Link>
          <Link href="/bookmarks" className={`${styles.navItem} ${isActive('/bookmarks') ? styles.navActive : ''}`}>
            <span className={styles.navIcon} aria-hidden="true">★</span>
            <span>Bookmarks</span>
            {counts.bookmarks !== null && <span className={styles.badge}>{counts.bookmarks}</span>}
          </Link>
          <a
            href="https://locked-in.ai.studio"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.navItem}
          >
            <span className={styles.navIcon} aria-hidden="true">↗</span>
            <span>Deep Work</span>
          </a>
        </nav>

        <div className={styles.sidebarFoot}>
          {onOpenSettings ? (
            <button type="button" className={styles.settingsBtn} onClick={onOpenSettings}>
              <span aria-hidden="true">⚙</span>
              <span>Settings</span>
            </button>
          ) : (
            <Link href="/app" className={styles.settingsBtn}>
              <span aria-hidden="true">←</span>
              <span>Workspace</span>
            </Link>
          )}
          <div className={styles.localMeta}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>Local-first</span>
          </div>
        </div>
      </aside>

      <div className={styles.mobileTop}>
        <Link href="/app" className={styles.brandLink}>
          <BuilderLogo size="sm" />
        </Link>
        <div className={styles.mobileTopRight}>
          <Link href="/" className={styles.landingChip}>Home</Link>
          {onOpenSettings && (
            <button
              type="button"
              className={styles.mobileSettingsBtn}
              onClick={onOpenSettings}
              aria-label="Settings"
              title="Settings"
            >
              ⚙
            </button>
          )}
        </div>
      </div>

      {onSearchChange && (
        <div className={styles.mobileSearchWrap}>
          <input
            type="search"
            value={searchQuery ?? ''}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter modules..."
            aria-label="Filter modules"
            className={styles.searchInput}
          />
        </div>
      )}

      <div className={styles.viewport}>{children}</div>

      <nav className={styles.mobileDock} aria-label="Mobile workspace navigation">
        <Link href="/app" className={isActive('/app') ? styles.dockActive : ''}>
          <span aria-hidden="true">⌘</span>
          <span>Space</span>
        </Link>
        <Link href="/mentor" className={isActive('/mentor') ? styles.dockActive : ''}>
          <span aria-hidden="true">◎</span>
          <span>Brain</span>
        </Link>
        <Link href="/tasks" className={isActive('/tasks') ? styles.dockActive : ''}>
          <span aria-hidden="true">✓</span>
          <span>Tasks</span>
        </Link>
        <Link href="/notes" className={isActive('/notes') ? styles.dockActive : ''}>
          <span aria-hidden="true">✎</span>
          <span>Notes</span>
        </Link>
        <Link href="/bookmarks" className={isActive('/bookmarks') ? styles.dockActive : ''}>
          <span aria-hidden="true">★</span>
          <span>Marks</span>
        </Link>
      </nav>
    </div>
  )
}
