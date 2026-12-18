'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import WelcomeBackdrop from './WelcomeBackdrop'
import OsShell from './OsShell'
import styles from './PageShell.module.css'

/**
 * The chrome a standalone page wears: the same world behind it, the same film
 * grain and safe-area gutters as the board, the same type scale, and exactly one
 * way back to the board. Everything page-specific arrives as `children`.
 *
 * The accent in the top wash is the default world's own accent — the same
 * value WelcomeBackdrop paints the aurora with when the page gives it no
 * wallpaper, so the glow and the light behind it are one colour, not two.
 */
export default function PageShell({
  title,
  kicker,
  children,
}: {
  title: string
  kicker: string
  children: React.ReactNode
}) {
  const shell = useRef<HTMLDivElement>(null)
  useEffect(() => {
    // gsap rides in lazily — it's only needed for this one entrance tween, so
    // it stays out of the page's critical bundle and is fetched after hydrate.
    let cancelled = false
    let cleanup: (() => void) | undefined
    import('gsap').then(({ default: gsap }) => {
      if (cancelled || !shell.current) return
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(shell.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.42, ease: 'power2.out' })
      }, shell)
      cleanup = () => mm.revert()
    })
    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])
  return (
    <main className={`${styles.page} grain-overlay`}>
      <WelcomeBackdrop />
      <div
        aria-hidden
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 2,
          pointerEvents: 'none',
          background: 'radial-gradient(60% 45% at 50% 0%, rgba(138, 180, 255, 0.12), transparent 70%)',
        }}
      />

      <OsShell>
        <div className={styles.shell} ref={shell}>
          <Link href="/app" className={styles.back}>← Workspace</Link>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.kicker}>{kicker}</p>
          <div className={styles.body}>{children}</div>
        </div>
      </OsShell>
    </main>
  )
}
