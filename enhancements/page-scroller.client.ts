import {
  PORTFOLIO_ROUTE_KEY,
  resolveLocaleFromPath,
  resolveRouteKeyFromPath
} from '~/shared/route-utils'

interface ResuxClientWindow extends Window {
  __RESUX__?: {
    globalState?: Record<string, unknown>
  }
  __RESUX_GLOBAL_STATE_REFS__?: Record<string, { value: unknown }>
}

let lastRouteUrl =
  typeof window !== 'undefined'
    ? `${window.location.pathname}${window.location.search}`
    : '/'

/**
 * Resumable page-scroller and progressive reveal enhancement.
 * Attaches via `<ClientEnhance name="page-scroller" trigger="page-load">`,
 * tracks reading scroll progress, reveals the floating Back-to-Top control,
 * observes [data-reveal] sections, and synchronizes mobile drawer/route state.
 */
export default defineClientEnhancement('page-scroller', (target) => {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return
  }

  const clientWindow = window as ResuxClientWindow
  let rafId = 0
  let pendingKeyboardFocusReset = false
  let revealObserver: IntersectionObserver | null = null

  function syncLocaleAndRouteState() {
    const pathname = window.location.pathname
    const routeKey = resolveRouteKeyFromPath(pathname)

    const globalRefs = clientWindow.__RESUX_GLOBAL_STATE_REFS__
    if (globalRefs?.[PORTFOLIO_ROUTE_KEY]) {
      globalRefs[PORTFOLIO_ROUTE_KEY].value = routeKey
    }
    const runtimeState = clientWindow.__RESUX__?.globalState
    if (runtimeState) {
      runtimeState[PORTFOLIO_ROUTE_KEY] = routeKey
    }

    const locale = resolveLocaleFromPath(pathname)
    const targetLang = locale === 'ar' ? 'ar-EG' : 'en'
    const targetDir = locale === 'ar' ? 'rtl' : 'ltr'
    const docEl = document.documentElement
    if (docEl.lang !== targetLang) docEl.lang = targetLang
    if (docEl.dir !== targetDir) docEl.dir = targetDir
  }

  function revealPendingInViewport() {
    const pendingNodes = document.querySelectorAll<HTMLElement>(
      '[data-reveal="pending"]'
    )
    if (pendingNodes.length === 0) return
    const thresholdY = (window.innerHeight || 900) * 0.98
    for (const node of pendingNodes) {
      if (node.getBoundingClientRect().top <= thresholdY) {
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

    revealPendingInViewport()
  }

  function scheduleScrollMetrics() {
    if (rafId !== 0) return
    rafId = window.requestAnimationFrame(updateScrollMetrics)
  }

  function setupRevealObserver() {
    revealObserver?.disconnect()
    revealObserver = null

    if (!('IntersectionObserver' in window)) return
    document.documentElement.classList.add('has-reveal-observer')

    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          el.dataset.reveal = 'visible'
          revealObserver?.unobserve(el)
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    )

    const revealTargets = document.querySelectorAll<HTMLElement>(
      '[data-reveal="pending"]'
    )
    for (const el of revealTargets) {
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
    scheduleScrollMetrics()
  }

  function onPageFinish() {
    const currentUrl = `${window.location.pathname}${window.location.search}`
    if (currentUrl !== lastRouteUrl) {
      lastRouteUrl = currentUrl
      closeOpenMobileDrawer()
    }
    syncLocaleAndRouteState()
    setupRevealObserver()
    scheduleScrollMetrics()
  }

  const initialUrl = `${window.location.pathname}${window.location.search}`
  if (initialUrl !== lastRouteUrl) {
    lastRouteUrl = initialUrl
    closeOpenMobileDrawer()
  }

  syncLocaleAndRouteState()
  setupRevealObserver()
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
