'use client'

import { useEffect } from 'react'

function hasScrollableAncestor(target: EventTarget | null, deltaY: number): boolean {
  let el = target instanceof HTMLElement ? target : null
  while (el && el !== document.body && el !== document.documentElement) {
    const style = window.getComputedStyle(el)
    const overflowY = style.overflowY
    if ((overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 1) {
      const atTop = el.scrollTop <= 0 && deltaY < 0
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1 && deltaY > 0
      if (!atTop && !atBottom) return true
    }
    el = el.parentElement
  }
  return false
}

export default function SmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!finePointer.matches || reducedMotion.matches) return

    let currentY = window.scrollY
    let targetY = window.scrollY
    let rafId = 0
    let ticking = false

    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

    const tick = () => {
      const diff = targetY - currentY
      if (Math.abs(diff) < 0.5) {
        currentY = targetY
        window.scrollTo(0, currentY)
        ticking = false
        rafId = 0
        return
      }
      currentY += diff * 0.14
      window.scrollTo(0, currentY)
      rafId = window.requestAnimationFrame(tick)
    }

    const start = () => {
      if (!ticking) {
        ticking = true
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.defaultPrevented) return
      if (document.body.style.overflow === 'hidden') return
      if (hasScrollableAncestor(e.target, e.deltaY)) return

      e.preventDefault()
      if (!ticking) {
        currentY = window.scrollY
        targetY = window.scrollY
      }
      const step = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY
      targetY = Math.max(0, Math.min(maxScroll(), targetY + step))
      start()
    }

    const onNativeScroll = () => {
      if (!ticking) {
        currentY = window.scrollY
        targetY = window.scrollY
      }
    }

    const onAnchorClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!link) return
      const id = link.getAttribute('href')?.slice(1)
      if (!id) return
      const dest = document.getElementById(id)
      if (!dest) return
      e.preventDefault()
      currentY = window.scrollY
      const top = dest.getBoundingClientRect().top + window.scrollY - 76
      targetY = Math.max(0, Math.min(maxScroll(), top))
      start()
      window.history.replaceState(null, '', `#${id}`)
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('scroll', onNativeScroll, { passive: true })
    document.addEventListener('click', onAnchorClick)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', onNativeScroll)
      document.removeEventListener('click', onAnchorClick)
    }
  }, [])

  return null
}
