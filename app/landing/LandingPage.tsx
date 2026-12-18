'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import BuilderLogo from '@/components/BuilderLogo'
import BrainOrb, { type OrbTone } from '@/components/BrainOrb'
import styles from './landing.module.css'

type MonitorItem = {
  id: string
  name: string
  category: string
  bezel: 'emerald' | 'amber' | 'cobalt' | 'slate'
  tone: OrbTone
  metric: string
  sub: string
  spark: string
}

const MONITORS: MonitorItem[] = [
  {
    id: 'train',
    name: 'Train',
    category: 'Train',
    bezel: 'emerald',
    tone: 'emerald',
    metric: '5d / wk',
    sub: 'Upper · Progressive overload',
    spark: 'M4 34 L24 28 L44 30 L64 19 L84 22 L106 11',
  },
  {
    id: 'finance',
    name: 'Finance',
    category: 'Finance',
    bezel: 'amber',
    tone: 'amber',
    metric: '+12.4%',
    sub: 'Runway · Subscriptions · Quotes',
    spark: 'M4 32 L26 29 L48 24 L68 26 L88 15 L106 10',
  },
  {
    id: 'sleep',
    name: 'Sleep',
    category: 'Sleep',
    bezel: 'cobalt',
    tone: 'cobalt',
    metric: '7.6 hrs',
    sub: 'Recovery · Nightly baseline',
    spark: 'M4 24 Q24 10 44 24 T84 22 T106 18',
  },
  {
    id: 'fuel',
    name: 'Fuel',
    category: 'Fuel',
    bezel: 'emerald',
    tone: 'emerald',
    metric: '2,420 kcal',
    sub: 'Protein target · Hydration',
    spark: 'M4 28 L22 25 L42 20 L64 21 L86 15 L106 14',
  },
  {
    id: 'peak',
    name: 'Peak',
    category: 'Peak',
    bezel: 'amber',
    tone: 'amber',
    metric: '91% focus',
    sub: 'Energy curve · Caffeine window',
    spark: 'M4 33 Q32 30 52 12 T106 24',
  },
  {
    id: 'screen',
    name: 'Screen',
    category: 'Screen',
    bezel: 'cobalt',
    tone: 'cobalt',
    metric: '2h 14m',
    sub: 'Deep work · Distraction budget',
    spark: 'M4 14 L24 18 L48 20 L70 25 L90 27 L106 30',
  },
  {
    id: 'tasks',
    name: 'Tasks',
    category: 'Tasks',
    bezel: 'slate',
    tone: 'slate',
    metric: '4 open',
    sub: 'Daily queue · Carry-forward',
    spark: 'M4 26 L26 26 L46 18 L66 18 L86 12 L106 12',
  },
  {
    id: 'notes',
    name: 'Notes',
    category: 'Notes',
    bezel: 'slate',
    tone: 'slate',
    metric: '28 notes',
    sub: 'Local journal · Instant search',
    spark: 'M4 22 L28 20 L52 24 L76 16 L106 15',
  },
  {
    id: 'brain',
    name: 'Brain',
    category: 'Brain',
    bezel: 'cobalt',
    tone: 'ice',
    metric: 'y = Σ w·x',
    sub: 'Goal equation · Weight tuner',
    spark: 'M4 30 C28 14 48 34 72 16 S94 12 106 10',
  },
]

const BRAIN_DOMAINS: {
  id: string
  label: string
  prompt: string
  answer: string
  tone: OrbTone
}[] = [
  {
    id: 'all',
    label: 'Whole system',
    prompt: 'How are my inputs weighted for the main goal right now?',
    answer: 'Train 28% · Sleep 22% · Fuel 18% · Peak 16% · Finance 16% — balanced for peak output.',
    tone: 'ice',
  },
  {
    id: 'train',
    label: 'Train',
    prompt: 'What changed after three consecutive strength sessions?',
    answer: 'Volume load climbed 6.4% while recovery held steady above 7.5 hours.',
    tone: 'emerald',
  },
  {
    id: 'fuel',
    label: 'Fuel',
    prompt: 'Am I hitting protein and calorie targets on training days?',
    answer: 'Averaging 2,420 kcal and 172g protein across the last 7 logged days.',
    tone: 'emerald',
  },
  {
    id: 'sleep',
    label: 'Sleep',
    prompt: 'How did last night affect today’s cognitive window?',
    answer: '7.6h logged — optimal deep-work window opens 09:30 to 12:30.',
    tone: 'cobalt',
  },
  {
    id: 'peak',
    label: 'Peak',
    prompt: 'When should I cut caffeine to protect tonight’s sleep?',
    answer: 'Last mate/coffee logged at 13:40 — clearance lands cleanly before 23:00.',
    tone: 'amber',
  },
  {
    id: 'finance',
    label: 'Finance',
    prompt: 'What is my recurring burn and portfolio delta this month?',
    answer: 'Subscriptions trimmed 14%; live Finnhub quotes synced on demand.',
    tone: 'amber',
  },
]

const WALL_TILES = Array.from({ length: 24 }, (_, idx) => {
  const src = MONITORS[idx % MONITORS.length]
  return { ...src, key: `${src.id}-${idx}` }
})

export default function LandingPage() {
  const [monitorFilter, setMonitorFilter] = useState('All')
  const [activeDomain, setActiveDomain] = useState('all')
  const [canvasMode, setCanvasMode] = useState<'space' | 'grid' | 'focus'>('grid')

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!nodes.length) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((n) => n.setAttribute('data-visible', 'true'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])

  const visibleMonitors =
    monitorFilter === 'All'
      ? MONITORS
      : MONITORS.filter((m) => m.category === monitorFilter || m.id === 'brain')

  const domainInfo = BRAIN_DOMAINS.find((d) => d.id === activeDomain) ?? BRAIN_DOMAINS[0]

  return (
    <div className={styles.page}>
      <div className={styles.backdrop} aria-hidden="true" />

      <header className={styles.nav}>
        <div className={styles.navInner}>
          <Link href="/" className={styles.navBrand}>
            <BuilderLogo size="sm" />
          </Link>
          <nav className={styles.navLinks} aria-label="Landing sections">
            <a href="#monitors">Workspaces</a>
            <a href="#brain">One Brain</a>
            <a href="#canvas">Canvas</a>
            <a href="#local">Local-first</a>
          </nav>
          <Link href="/app" className={styles.navCta}>
            Open Workspace
          </Link>
        </div>
      </header>

      <main className={styles.main}>
        {/* Hero */}
        <section className={styles.hero}>
          <div className={styles.heroBadge}>Local-first personal operating system</div>
          <div className={styles.heroLogoWrap}>
            <BuilderLogo size="lg" />
          </div>
          <h1 className={styles.heroTitle}>
            Your whole system
            <span className={styles.mutedLine}>on one screen.</span>
          </h1>
          <p className={styles.heroSub}>
            One local-first brain that weighs your goals, and dedicated workspaces for training,
            fuel, recovery, focus, and finance — running privately in your browser.
          </p>
          <div className={styles.heroActions}>
            <Link href="/app" className={styles.primaryBtn}>
              Launch builderOS
            </Link>
            <Link href="/mentor" className={styles.secondaryBtn}>
              Inspect the Brain
            </Link>
          </div>
          <p className={styles.heroFootnote}>Zero backend · Zero accounts · Saved in your browser</p>

          {/* Interactive Desktop Window Showcase */}
          <div id="monitors" className={styles.windowFrame}>
            <div className={styles.windowBar}>
              <div className={styles.windowDots} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className={styles.windowPills} role="tablist" aria-label="Filter modules">
                {['All', 'Train', 'Fuel', 'Sleep', 'Peak', 'Finance', 'Tasks', 'Notes'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={monitorFilter === tab}
                    className={`${styles.windowPill} ${monitorFilter === tab ? styles.windowPillActive : ''}`}
                    onClick={() => setMonitorFilter(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <Link href="/app" className={styles.windowOpenLink}>
                Enter /app →
              </Link>
            </div>

            <div className={styles.monitorGrid}>
              {visibleMonitors.map((item) => (
                <Link
                  key={item.id}
                  href="/app"
                  className={`${styles.monitorCard} ${styles[`bezel_${item.bezel}`]}`}
                >
                  <div className={styles.monitorScreen}>
                    <div className={styles.monitorTop}>
                      <span className={styles.monitorCode}>{item.name}</span>
                      <span className={styles.monitorMetric}>{item.metric}</span>
                    </div>
                    <svg className={styles.monitorSpark} viewBox="0 0 110 42" fill="none" aria-hidden="true">
                      <path d={item.spark} className={styles.sparkPath} />
                    </svg>
                    <div className={styles.monitorSub}>{item.sub}</div>
                  </div>
                  <div className={styles.monitorFooter}>
                    <BrainOrb size={18} tone={item.tone} pulse={false} />
                    <span className={styles.monitorName}>{item.name}</span>
                    <span className={styles.monitorArrow}>↗</span>
                  </div>
                </Link>
              ))}
            </div>

            <div className={styles.windowBottomBar}>
              <BrainOrb size={22} tone="ice" pulse={false} />
              <span className={styles.windowPromptText}>
                y = Σ w·x · 7 active modules connected locally
              </span>
              <Link href="/app" className={styles.windowLaunchChip}>
                Launch
              </Link>
            </div>
          </div>
        </section>

        {/* Section 2: Radial Brain Constellation */}
        <section id="brain" className={styles.section} data-reveal>
          <h2 className={styles.sectionTitle}>
            Every discipline,
            <span className={styles.mutedLine}>working from one brain.</span>
          </h2>
          <p className={styles.sectionSub}>
            Set your goal once. Training, fuel, sleep, focus, and finance feed the same equation so
            every weight stays aligned.
          </p>

          <div className={styles.constellation}>
            <div className={styles.orbitRingOuter} aria-hidden="true" />
            <div className={styles.orbitRingInner} aria-hidden="true" />

            <div className={styles.clusterLeftTop} aria-hidden="true">
              <BrainOrb size={24} tone="cobalt" pulse={false} />
              <BrainOrb size={20} tone="cobalt" pulse={false} />
              <BrainOrb size={22} tone="cobalt" pulse={false} />
            </div>
            <div className={styles.clusterLeftBottom} aria-hidden="true">
              <BrainOrb size={22} tone="emerald" pulse={false} />
              <BrainOrb size={26} tone="emerald" pulse={false} />
              <BrainOrb size={18} tone="emerald" pulse={false} />
            </div>
            <div className={styles.clusterBottom} aria-hidden="true">
              <BrainOrb size={22} tone="amber" pulse={false} />
              <BrainOrb size={24} tone="amber" pulse={false} />
              <BrainOrb size={20} tone="amber" pulse={false} />
            </div>
            <div className={styles.clusterRightTop} aria-hidden="true">
              <BrainOrb size={22} tone="emerald" pulse={false} />
              <BrainOrb size={20} tone="slate" pulse={false} />
              <BrainOrb size={24} tone="emerald" pulse={false} />
            </div>
            <div className={styles.clusterRightBottom} aria-hidden="true">
              <BrainOrb size={24} tone="ice" pulse={false} />
              <BrainOrb size={20} tone="cobalt" pulse={false} />
              <BrainOrb size={22} tone="ice" pulse={false} />
            </div>

            <div className={styles.constellationCore}>
              <BrainOrb size={72} tone={domainInfo.tone} />
              <div className={styles.coreMetric}>y = Σ w·x</div>
              <div className={styles.coreSub}>100% local equation</div>
            </div>
          </div>

          <div className={styles.insightBox}>
            <div className={styles.insightPrompt}>
              <BrainOrb size={20} tone={domainInfo.tone} pulse={false} />
              <span>{domainInfo.prompt}</span>
            </div>
            <p className={styles.insightAnswer}>{domainInfo.answer}</p>
          </div>

          <div className={styles.domainPills} role="tablist" aria-label="Brain domains">
            {BRAIN_DOMAINS.map((d) => (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={activeDomain === d.id}
                className={`${styles.domainPill} ${activeDomain === d.id ? styles.domainPillActive : ''}`}
                onClick={() => setActiveDomain(d.id)}
              >
                {d.label}
              </button>
            ))}
          </div>
        </section>

        {/* Section 3: Panoramic Multi-Monitor Wall */}
        <section className={styles.wallSection} data-reveal>
          <h2 className={styles.sectionTitle}>
            Give every domain
            <span className={styles.mutedLine}>its own workspace.</span>
          </h2>
          <p className={styles.sectionSub}>
            Each module runs in its own isolated sandbox with persistent local storage. Swap, reorder,
            or add custom modules anytime.
          </p>

          <div className={styles.monitorWall} aria-hidden="true">
            {WALL_TILES.map((tile) => (
              <div key={tile.key} className={`${styles.wallCard} ${styles[`bezel_${tile.bezel}`]}`}>
                <div className={styles.wallScreen}>
                  <span className={styles.wallLabel}>{tile.name}</span>
                  <svg viewBox="0 0 110 42" fill="none" className={styles.wallSpark}>
                    <path d={tile.spark} className={styles.sparkPath} />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Space | Grid | Focus Canvas */}
        <section id="canvas" className={styles.section} data-reveal>
          <h2 className={styles.sectionTitle}>
            All your execution
            <span className={styles.mutedLine}>on one canvas.</span>
          </h2>
          <p className={styles.sectionSub}>
            Switch seamlessly between spacious monitoring, full grid overview, and distraction-free
            focus mode inside your workspace.
          </p>

          <div className={styles.modeSwitch} role="tablist" aria-label="Canvas mode">
            {(['space', 'grid', 'focus'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                role="tab"
                aria-selected={canvasMode === mode}
                className={`${styles.modeBtn} ${canvasMode === mode ? styles.modeBtnActive : ''}`}
                onClick={() => setCanvasMode(mode)}
              >
                {mode[0].toUpperCase() + mode.slice(1)}
              </button>
            ))}
          </div>

          <div className={`${styles.canvasShowcase} ${styles[`canvas_${canvasMode}`]}`}>
            <div className={styles.canvasPane}>
              <div className={styles.paneHead}>
                <span>Today’s Tasks</span>
                <span className={styles.paneTag}>/tasks</span>
              </div>
              <ul className={styles.paneList}>
                <li><span className={styles.dotDone} />Ship builderOS shell tokens</li>
                <li><span className={styles.dotActive} />Upper body strength session</li>
                <li><span className={styles.dotIdle} />Review weekly finance burn</li>
              </ul>
            </div>

            <div className={styles.canvasPane}>
              <div className={styles.paneHead}>
                <span>Brain Equation</span>
                <span className={styles.paneTag}>/mentor</span>
              </div>
              <div className={styles.paneBars}>
                <div><span>Train</span><div className={styles.bar}><i style={{ width: '78%' }} /></div><strong>28%</strong></div>
                <div><span>Sleep</span><div className={styles.bar}><i style={{ width: '64%' }} /></div><strong>22%</strong></div>
                <div><span>Finance</span><div className={styles.bar}><i style={{ width: '50%' }} /></div><strong>16%</strong></div>
              </div>
            </div>

            <div className={styles.canvasPane}>
              <div className={styles.paneHead}>
                <span>Field Notes</span>
                <span className={styles.paneTag}>/notes</span>
              </div>
              <p className={styles.paneCopy}>
                “Morning focus peaks 90 minutes after waking. Keep heavy architecture blocks before
                noon and defer admin work to 16:00.”
              </p>
            </div>

            {canvasMode !== 'focus' && (
              <>
                <div className={styles.canvasPane}>
                  <div className={styles.paneHead}>
                    <span>Peak Curve</span>
                    <span className={styles.paneTag}>Live</span>
                  </div>
                  <svg viewBox="0 0 220 68" fill="none" className={styles.canvasSvg} aria-hidden="true">
                    <path d="M8 54 Q64 46 108 18 T212 42" stroke="#8AB4FF" strokeWidth="2" />
                    <circle cx="108" cy="18" r="4" fill="#F5F7FA" />
                  </svg>
                </div>

                <div className={styles.canvasPane}>
                  <div className={styles.paneHead}>
                    <span>Bookmarks</span>
                    <span className={styles.paneTag}>/bookmarks</span>
                  </div>
                  <div className={styles.paneChips}>
                    <span>Deep Work ↗</span>
                    <span>Docs</span>
                    <span>Metrics</span>
                    <span>Design</span>
                  </div>
                </div>

                <div className={styles.canvasPane}>
                  <div className={styles.paneHead}>
                    <span>Fuel & Recovery</span>
                    <span className={styles.paneTag}>Synced</span>
                  </div>
                  <div className={styles.paneStats}>
                    <div><strong>2,420</strong><span>kcal</span></div>
                    <div><strong>172g</strong><span>protein</span></div>
                    <div><strong>7.6h</strong><span>sleep</span></div>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className={styles.floatingBar}>
            <BrainOrb size={24} tone="ice" pulse={false} />
            <span>Open your live workspace to rearrange modules and tune goal weights.</span>
            <Link href="/app" className={styles.floatingBtn}>
              Open /app
            </Link>
          </div>
        </section>

        {/* Section 5: Signal Flow */}
        <section className={styles.splitSection} data-reveal>
          <div className={styles.splitText}>
            <h2 className={styles.splitTitle}>
              What one module logs,
              <span className={styles.mutedLine}>the whole system knows.</span>
            </h2>
            <p className={styles.splitSub}>
              Every input feeds the same local state bridge. Update sleep, training, or goals once
              and your equation reflects it immediately.
            </p>
          </div>
          <div className={styles.flowTree}>
            <div className={styles.flowNode}>
              <BrainOrb size={22} tone="cobalt" pulse={false} />
              <div>
                <strong>Sleep</strong>
                <span>Logged 6.1h recovery night</span>
              </div>
            </div>
            <div className={styles.flowStem} aria-hidden="true" />
            <div className={styles.flowCore}>
              <BrainOrb size={44} tone="ice" />
            </div>
            <div className={styles.flowBranchRow}>
              <div className={styles.flowLeaf}>
                <BrainOrb size={18} tone="emerald" pulse={false} />
                <strong>Train</strong>
                <span>Caps volume target</span>
              </div>
              <div className={styles.flowLeaf}>
                <BrainOrb size={18} tone="amber" pulse={false} />
                <strong>Peak</strong>
                <span>Shifts focus window</span>
              </div>
              <div className={styles.flowLeaf}>
                <BrainOrb size={18} tone="slate" pulse={false} />
                <strong>Tasks</strong>
                <span>Prioritizes top 3</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Local-first + Final Launch CTA */}
        <section id="local" className={styles.closingSection} data-reveal>
          <div className={styles.closingOrb}>
            <BrainOrb size={64} tone="ice" />
          </div>
          <h2 className={styles.sectionTitle}>
            Step inside
            <span className={styles.mutedLine}>your operating system.</span>
          </h2>
          <p className={styles.sectionSub}>
            Private by design. Everything lives in your browser’s local storage with zero external
            lock-in.
          </p>
          <div className={styles.heroActions}>
            <Link href="/app" className={styles.primaryBtn}>
              Launch builderOS
            </Link>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <BuilderLogo size="sm" />
          <div className={styles.footerLinks}>
            <Link href="/app">Workspace</Link>
            <Link href="/mentor">Brain</Link>
            <Link href="/tasks">Tasks</Link>
            <Link href="/notes">Notes</Link>
            <Link href="/bookmarks">Bookmarks</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
