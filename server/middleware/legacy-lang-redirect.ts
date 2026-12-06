interface NodeRequestLike {
  url?: string
}

const PUBLIC_BASE_PATHS = new Set(['/', '/about', '/qualifications', '/skills', '/contact'])

export default defineServerMiddleware((event) => {
  const req = event.node?.req as NodeRequestLike | undefined
  const reqUrl = String(req?.url || event.path || '/')
  const parsed = new URL(reqUrl, 'https://resux.invalid')

  const eventQueryLang = event.query?.lang
  const queryLang =
    (Array.isArray(eventQueryLang) ? eventQueryLang[0] : eventQueryLang) ??
    parsed.searchParams.get('lang')
  if (queryLang !== 'ar' && queryLang !== 'en') return

  const pathname = parsed.pathname.replace(/\/+$/, '') || '/'
  const withoutAr =
    pathname === '/ar'
      ? '/'
      : pathname.startsWith('/ar/')
        ? pathname.slice(3)
        : pathname
  if (!PUBLIC_BASE_PATHS.has(withoutAr)) return

  parsed.searchParams.delete('lang')
  const restSearch = parsed.searchParams.toString()
  const searchSuffix = restSearch ? `?${restSearch}` : ''
  const targetPath =
    queryLang === 'ar'
      ? withoutAr === '/'
        ? `/ar${searchSuffix}`
        : `/ar${withoutAr}${searchSuffix}`
      : `${withoutAr}${searchSuffix}`

  return new Response(null, {
    status: 301,
    headers: { location: targetPath }
  })
})
