import {
  resolveLocaleFromPath,
  resolveRouteKeyFromPath,
  resolveSwitchLocaleHref
} from '~/shared/route-utils'

let lastRouteUrl =
  typeof window !== 'undefined'
    ? `${window.location.pathname}${window.location.search}`
    : '/'
let hasMountedEnhancement = false

/**
 * Resumable page-scroller, header active-route sync, and progressive reveal enhancement.
 * Attaches via `<ClientEnhance name="page-scroller" trigger="page-load">`,
 * keeps desktop and mobile header navigation active states synchronized across Resux SPA swaps,
 * tracks reading scroll progress, reveals the floating Back-to-Top control,
 * and orchestrates smooth below-the-fold scroll reveals and route entrance animations.
 */
export default defineClientEnhancement('page-scroller', (target) => {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return
  }

  let rafId = 0
  let pendingKeyboardFocusReset = false
  let revealObserver: IntersectionObserver | null = null

  function syncHeaderActiveLinks(pathnameOverride?: string) {
    const activePathname = pathnameOverride ?? window.location.pathname
    const targetRouteKey = resolveRouteKeyFromPath(activePathname)
    const navAnchors = document.querySelectorAll<HTMLAnchorElement>(
      '.desktop-nav .nav-link[href], .mobile-drawer-nav .mobile-nav-item[href]'
    )
    for (const anchor of navAnchors) {
      let anchorRouteKey = 'home'
      try {
        const parsed = new URL(anchor.href, window.location.origin)
        anchorRouteKey = resolveRouteKeyFromPath(parsed.pathname)
      } catch {
        continue
      }
      const isCurrent = anchorRouteKey === targetRouteKey
      if (isCurrent) {
        anchor.setAttribute('aria-current', 'page')
        anchor.classList.add('is-active')
      } else {
        anchor.removeAttribute('aria-current')
        anchor.classList.remove('is-active')
      }
    }

    const switchHref = resolveSwitchLocaleHref(activePathname)
    for (const toggle of document.querySelectorAll<HTMLAnchorElement>(
      '.lang-toggle-btn[href]'
    )) {
      toggle.setAttribute('href', switchHref)
    }
  }

  function syncLocaleAndRouteState(pathnameOverride?: string) {
    const pathname = pathnameOverride ?? window.location.pathname
    syncHeaderActiveLinks(pathname)

    const locale = resolveLocaleFromPath(pathname)
    const targetLang = locale === 'ar' ? 'ar-EG' : 'en'
    const targetDir = locale === 'ar' ? 'rtl' : 'ltr'
    const docEl = document.documentElement
    if (docEl.lang !== targetLang) docEl.lang = targetLang
    if (docEl.dir !== targetDir) docEl.dir = targetDir
  }

  function revealPendingInViewport(forceAll = false) {
    const pendingNodes = document.querySelectorAll<HTMLElement>(
      '[data-reveal="pending"]'
    )
    if (pendingNodes.length === 0) return
    const thresholdY = (window.innerHeight || 900) * 1.04
    for (const node of pendingNodes) {
      if (forceAll || node.getBoundingClientRect().top <= thresholdY) {
        node.dataset.reveal = 'visible'
        revealObserver?.unobserve(node)
      }
    }
  }

  function updateScrollMetrics() {
    rafId = 0
    const docEl = document.documentElement
    const scrollY = window.scrollY || docEl.scrollTop || 0
    const maxScroll = Math.max(0, docEl.scrollHeight - window.innerHeight)
    const progress =
      maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0

    const progressBar = document.getElementById('scroll-progress-bar')
    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress.toFixed(4)})`
    }

    const header = document.querySelector('.site-header')
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 12)
    }

    const backToTopBtn = document.getElementById(
      'back-to-top-btn'
    ) as HTMLButtonElement | null
    if (backToTopBtn) {
      const showTop = scrollY > 320
      if (backToTopBtn.hidden === showTop) {
        backToTopBtn.hidden = !showTop
      }
      backToTopBtn.classList.toggle('is-visible', showTop)
    }

    if (pendingKeyboardFocusReset && scrollY <= 8) {
      pendingKeyboardFocusReset = false
      const mainContent = document.getElementById('main-content')
      mainContent?.focus({ preventScroll: true })
    }

    const nearBottom = maxScroll > 0 && scrollY >= maxScroll - 8
    revealPendingInViewport(nearBottom)
  }

  function scheduleScrollMetrics() {
    if (rafId !== 0) return
    rafId = window.requestAnimationFrame(updateScrollMetrics)
  }

  function triggerRouteEntranceAnimation() {
    if (typeof document.startViewTransition === 'function') return
    const reducedMotion = Boolean(
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    )
    if (reducedMotion) return
    const pageRoot = document.querySelector<HTMLElement>(
      '#main-content [data-rx-page] > *'
    )
    if (!pageRoot) return
    pageRoot.classList.remove('page-stage-enter')
    // Force style recalc only when restarting fallback route entrance keyframe on swap
    void pageRoot.offsetWidth
    pageRoot.classList.add('page-stage-enter')
    pageRoot.addEventListener(
      'animationend',
      () => pageRoot.classList.remove('page-stage-enter'),
      { once: true }
    )
  }

  function assignRevealStagger(el: HTMLElement) {
    const parent = el.parentElement
    if (!parent) return
    if (
      parent.classList.contains('grid-2') ||
      parent.classList.contains('grid-3') ||
      parent.classList.contains('timeline-track') ||
      parent.classList.contains('faq-stack')
    ) {
      const index = Array.prototype.indexOf.call(parent.children, el)
      if (index > 0) {
        const delayMs = Math.min(index % 4, 3) * 70
        el.style.setProperty('--reveal-delay', `${delayMs}ms`)
      }
    }
  }

  function setupRevealObserver() {
    revealObserver?.disconnect()
    revealObserver = null

    const reducedMotion = Boolean(
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    )
    const revealNodes = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (reducedMotion || !('IntersectionObserver' in window)) {
      document.documentElement.classList.remove('has-reveal-observer')
      for (const el of revealNodes) {
        el.dataset.reveal = 'visible'
      }
      return
    }

    document.documentElement.classList.add('has-reveal-observer')

    const foldThreshold = (window.innerHeight || 900) * 0.94
    for (const el of revealNodes) {
      assignRevealStagger(el)
      const rect = el.getBoundingClientRect()
      if (rect.top >= foldThreshold) {
        el.dataset.reveal = 'pending'
      } else {
        el.dataset.reveal = 'visible'
      }
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          el.dataset.reveal = 'visible'
          revealObserver?.unobserve(el)
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -16px 0px' }
    )

    const pendingTargets = document.querySelectorAll<HTMLElement>(
      '[data-reveal="pending"]'
    )
    for (const el of pendingTargets) {
      revealObserver.observe(el)
    }
    revealPendingInViewport()
  }

  function closeOpenMobileDrawer() {
    const closeBtn = document.querySelector<HTMLButtonElement>(
      '#mobile-nav-drawer .mobile-drawer-close-btn'
    )
    closeBtn?.click()
  }

  function onTargetClick(event: Event) {
    const origin = event.target as Element | null
    if (origin?.closest('.mobile-menu-trigger')) {
      window.requestAnimationFrame(() => {
        syncHeaderActiveLinks()
      })
      return
    }

    const clickedAnchor = origin?.closest<HTMLAnchorElement>('a[href]')
    if (
      clickedAnchor &&
      !clickedAnchor.hasAttribute('download') &&
      !clickedAnchor.target
    ) {
      try {
        const parsed = new URL(clickedAnchor.href, window.location.origin)
        const rawHref = clickedAnchor.getAttribute('href') || ''
        if (
          parsed.origin === window.location.origin &&
          !rawHref.startsWith('#') &&
          !parsed.pathname.startsWith('/api/') &&
          !parsed.pathname.startsWith('/cv/') &&
          resolveLocaleFromPath(parsed.pathname) ===
            resolveLocaleFromPath(window.location.pathname)
        ) {
          syncHeaderActiveLinks(parsed.pathname)
        }
      } catch {
        // Ignore malformed URLs
      }
    }

    if (origin?.closest('#mobile-nav-drawer a[href]')) {
      closeOpenMobileDrawer()
      return
    }
    const backBtn = origin?.closest('#back-to-top-btn')
    if (!backBtn) return

    const isKeyboardActivation =
      event instanceof MouseEvent ? event.detail === 0 : true
    pendingKeyboardFocusReset = isKeyboardActivation
    if (!isKeyboardActivation && backBtn instanceof HTMLElement) {
      backBtn.blur()
    }

    const reducedMotion = Boolean(
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    )
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth'
    })
    scheduleScrollMetrics()
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      closeOpenMobileDrawer()
    }
  }

  function onPopState() {
    lastRouteUrl = `${window.location.pathname}${window.location.search}`
    closeOpenMobileDrawer()
    syncLocaleAndRouteState()
    setupRevealObserver()
    triggerRouteEntranceAnimation()
    scheduleScrollMetrics()
  }

  function onPageFinish() {
    const currentUrl = `${window.location.pathname}${window.location.search}`
    const routeChanged = currentUrl !== lastRouteUrl
    if (routeChanged) {
      lastRouteUrl = currentUrl
      closeOpenMobileDrawer()
    }
    syncLocaleAndRouteState()
    setupRevealObserver()
    if (routeChanged) {
      triggerRouteEntranceAnimation()
    }
    scheduleScrollMetrics()
  }

  const initialUrl = `${window.location.pathname}${window.location.search}`
  const mountedAfterSwap = hasMountedEnhancement && initialUrl !== lastRouteUrl
  if (initialUrl !== lastRouteUrl) {
    lastRouteUrl = initialUrl
    closeOpenMobileDrawer()
  }
  hasMountedEnhancement = true

  syncLocaleAndRouteState()
  setupRevealObserver()
  if (mountedAfterSwap) {
    triggerRouteEntranceAnimation()
  }
  scheduleScrollMetrics()

  target.addEventListener('click', onTargetClick)
  window.addEventListener('scroll', scheduleScrollMetrics, { passive: true })
  window.addEventListener('resize', scheduleScrollMetrics, { passive: true })
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('popstate', onPopState)
  window.addEventListener('resux:page:finish', onPageFinish)

  return () => {
    if (rafId !== 0) {
      window.cancelAnimationFrame(rafId)
      rafId = 0
    }
    revealObserver?.disconnect()
    revealObserver = null
    target.removeEventListener('click', onTargetClick)
    window.removeEventListener('scroll', scheduleScrollMetrics)
    window.removeEventListener('resize', scheduleScrollMetrics)
    window.removeEventListener('keydown', onKeyDown)
    window.removeEventListener('popstate', onPopState)
    window.removeEventListener('resux:page:finish', onPageFinish)
  }
})
