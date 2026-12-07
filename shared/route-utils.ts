import type { Locale, RouteKey } from '../data/profile'

export const PORTFOLIO_TOAST_KEY = 'portfolio-toast-message'

/** Normalizes any locale value to a supported portfolio locale. */
export function normalizePortfolioLocale(value: unknown): Locale {
  return value === 'ar' ? 'ar' : 'en'
}

/** Resolves locale directly from a pathname prefix (`/ar/...`). */
export function resolveLocaleFromPath(pathname: string | undefined): Locale {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/'
  return clean === '/ar' || clean.startsWith('/ar/') ? 'ar' : 'en'
}

/** Resolves a pathname (with or without `/ar` prefix) into a known RouteKey. */
export function resolveRouteKeyFromPath(pathname: string | undefined): RouteKey {
  const normalized = (pathname || '/').replace(/\/+$/, '') || '/'
  const basePath =
    normalized === '/ar'
      ? '/'
      : normalized.startsWith('/ar/')
        ? normalized.slice(3) || '/'
        : normalized
  if (basePath === '/about') return 'about'
  if (basePath === '/qualifications') return 'qualifications'
  if (basePath === '/skills') return 'skills'
  if (basePath === '/contact') return 'contact'
  return 'home'
}

const ROUTE_PATH_MAP: Record<RouteKey, string> = {
  home: '/',
  about: '/about',
  qualifications: '/qualifications',
  skills: '/skills',
  contact: '/contact'
}

/** Resolves the counterpart locale path for any current pathname. */
export function resolveSwitchLocaleHref(pathname: string | undefined): string {
  const currentLocale = resolveLocaleFromPath(pathname)
  const routeKey = resolveRouteKeyFromPath(pathname)
  const basePath = ROUTE_PATH_MAP[routeKey]
  if (currentLocale === 'ar') {
    return basePath
  }
  return basePath === '/' ? '/ar' : `/ar${basePath}`
}
