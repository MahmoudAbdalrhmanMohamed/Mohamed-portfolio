import { spawn } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

const PRODUCTION_ORIGIN = 'https://mohamed-abdelrahman-hr.vercel.app'
const ROUTES = ['/', '/about', '/qualifications', '/skills', '/contact']

function parseArgs() {
  const idx = process.argv.indexOf('--base-url')
  if (idx !== -1 && process.argv[idx + 1]) {
    return process.argv[idx + 1].replace(/\/$/, '')
  }
  return process.env.BASE_URL ? process.env.BASE_URL.replace(/\/$/, '') : null
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message)
  }
}

function stripScripts(html) {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
}

function extractTags(html, regex) {
  return [...html.matchAll(regex)].map((m) => m[0])
}

function decodeHtmlAttr(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

function getAttr(tag, name) {
  const re = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i')
  const match = re.exec(tag)
  if (!match) return null
  return decodeHtmlAttr(match[1] ?? match[2] ?? match[3] ?? '')
}

function getTitle(html) {
  const match = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)
  return match ? match[1].trim() : ''
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url)
      if (res.status >= 500) {
        const body = await res.text()
        throw new Error(`Server returned HTTP ${res.status} on ${url}: ${body.slice(0, 300)}`)
      }
      if (res.ok) return
    } catch (err) {
      if (err instanceof Error && err.message.startsWith('Server returned HTTP')) {
        throw err
      }
    }
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error(`Timed out waiting for preview server at ${url}`)
}

function localizeRoutePath(route, lang) {
  if (lang === 'ar') {
    return route === '/' ? '/ar' : `/ar${route}`
  }
  return route
}

async function runAudit(baseUrl) {
  const titlesSeen = new Map()
  const descriptionsSeen = new Map()

  for (const route of ROUTES) {
    for (const lang of ['en', 'ar']) {
      const urlPath = localizeRoutePath(route, lang)
      const res = await fetch(`${baseUrl}${urlPath}`)
      assert(res.status === 200, `Expected 200 for ${urlPath}, got ${res.status}`)
      const html = await res.text()
      assert(
        html.includes('resux-custom-font-faces'),
        `Missing resuxjs/fonts stylesheet on ${urlPath}`
      )

      const htmlTagMatch = /<html\b[^>]*>/i.exec(html)
      assert(htmlTagMatch, `Missing <html> tag on ${urlPath}`)
      const htmlLang = getAttr(htmlTagMatch[0], 'lang')
      const htmlDir = getAttr(htmlTagMatch[0], 'dir')
      assert(
        htmlLang === (lang === 'ar' ? 'ar-EG' : 'en'),
        `Expected lang=${lang === 'ar' ? 'ar-EG' : 'en'} on ${urlPath}, got ${htmlLang}`
      )
      assert(
        htmlDir === (lang === 'ar' ? 'rtl' : 'ltr'),
        `Expected dir=${lang === 'ar' ? 'rtl' : 'ltr'} on ${urlPath}, got ${htmlDir}`
      )

      const title = getTitle(html)
      assert(title.length >= 25, `Title too short on ${urlPath}: "${title}"`)
      assert(
        !titlesSeen.has(`${lang}:${title}`),
        `Duplicate title for ${lang} on ${urlPath}: "${title}"`
      )
      titlesSeen.set(`${lang}:${title}`, urlPath)

      const metas = extractTags(html, /<meta\b[^>]*>/gi)
      const links = extractTags(html, /<link\b[^>]*>/gi)

      const findMeta = (key, val) =>
        metas.filter((m) => (getAttr(m, key) || '').toLowerCase() === val.toLowerCase())

      const descTags = findMeta('name', 'description')
      assert(descTags.length === 1, `Expected 1 description meta on ${urlPath}, found ${descTags.length}`)
      const desc = getAttr(descTags[0], 'content') || ''
      assert(desc.length >= 80, `Description too short on ${urlPath}: "${desc}"`)
      assert(
        !descriptionsSeen.has(`${lang}:${desc}`),
        `Duplicate description for ${lang} on ${urlPath}`
      )
      descriptionsSeen.set(`${lang}:${desc}`, urlPath)

      for (const bot of ['robots', 'googlebot', 'bingbot']) {
        const botTags = findMeta('name', bot)
        assert(botTags.length >= 1, `Missing <meta name="${bot}"> on ${urlPath}`)
        const botContent = getAttr(botTags[0], 'content') || ''
        assert(botContent.includes('index'), `Expected index in ${bot} on ${urlPath}`)
      }

      const canonicals = links.filter(
        (l) => (getAttr(l, 'rel') || '').toLowerCase() === 'canonical'
      )
      assert(canonicals.length === 1, `Expected exactly 1 canonical link on ${urlPath}, found ${canonicals.length}`)
      const canonicalHref = getAttr(canonicals[0], 'href') || ''
      const expectedCanonical = `${baseUrl}${urlPath}`
      assert(
        canonicalHref === expectedCanonical,
        `Canonical href on ${urlPath} must equal ${expectedCanonical}, got ${canonicalHref}`
      )

      const alternates = links.filter(
        (l) => (getAttr(l, 'rel') || '').toLowerCase() === 'alternate'
      )
      const hreflangs = new Set(alternates.map((a) => getAttr(a, 'hreflang')))
      for (const requiredLang of ['en', 'ar', 'x-default']) {
        assert(hreflangs.has(requiredLang), `Missing hreflang="${requiredLang}" on ${urlPath}`)
      }
      const arAlt = alternates.find((a) => getAttr(a, 'hreflang') === 'ar')
      const arAltHref = (arAlt && getAttr(arAlt, 'href')) || ''
      assert(
        !arAltHref.includes('?lang=') && arAltHref.includes('/ar'),
        `Expected path-based /ar hreflang on ${urlPath}, got ${arAltHref}`
      )

      const plusPreloads = links.filter((l) =>
        (getAttr(l, 'href') || '').includes('plus-jakarta-sans-latin-wght-normal.woff2')
      )
      assert(
        plusPreloads.length <= 1,
        `Expected at most 1 Plus Jakarta Sans preload on ${urlPath}, found ${plusPreloads.length}`
      )

      const ogImages = findMeta('property', 'og:image')
      const ogTypes = findMeta('property', 'og:image:type')
      const ogWidths = findMeta('property', 'og:image:width')
      const ogHeights = findMeta('property', 'og:image:height')
      const twitterImages = findMeta('name', 'twitter:image')
      assert(ogImages.length === 1, `Missing og:image on ${urlPath}`)
      assert(ogTypes.length === 1 && getAttr(ogTypes[0], 'content') === 'image/jpeg', `Missing og:image:type=image/jpeg on ${urlPath}`)
      assert(ogWidths.length === 1 && getAttr(ogWidths[0], 'content') === '1200', `Missing og:image:width=1200 on ${urlPath}`)
      assert(ogHeights.length === 1 && getAttr(ogHeights[0], 'content') === '630', `Missing og:image:height=630 on ${urlPath}`)
      assert(twitterImages.length === 1, `Missing twitter:image on ${urlPath}`)
      const ogImgUrl = getAttr(ogImages[0], 'content') || ''
      assert(!ogImgUrl.endsWith('.svg'), `og:image must not be SVG on ${urlPath}: ${ogImgUrl}`)
      if (lang === 'ar') {
        assert(ogImgUrl.endsWith('-ar.jpg'), `Arabic route ${urlPath} must use Arabic -ar.jpg OG image, got ${ogImgUrl}`)
      }
      const ogPath = ogImgUrl.replace(PRODUCTION_ORIGIN, '')
      const imgRes = await fetch(`${baseUrl}${ogPath}`)
      assert(imgRes.status === 200, `Failed to fetch og:image ${ogPath}: status ${imgRes.status}`)
      const contentType = imgRes.headers.get('content-type') || ''
      assert(
        /^image\/(jpeg|png|webp)/i.test(contentType),
        `Invalid og:image Content-Type (${contentType}) for ${ogPath}`
      )
      const ogBytes = (await imgRes.arrayBuffer()).byteLength
      assert(ogBytes <= 150 * 1024, `OG image ${ogPath} exceeds 150 KB (${ogBytes} bytes)`)

      const bodyHtml = stripScripts(html)
      const h1Matches = bodyHtml.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || []
      assert(
        h1Matches.length === 1,
        `Expected exactly 1 <h1> on ${urlPath}, found ${h1Matches.length}`
      )

      if (route === '/' || route === '/about') {
        const imgTags = extractTags(bodyHtml, /<img\b[^>]*>/gi)
        const portraitTag = imgTags.find((tag) => {
          const src = getAttr(tag, 'src') || ''
          return decodeURIComponent(src).includes('/images/mohamed-portrait.jpg')
        })
        assert(portraitTag, `Missing rendered portrait <img> on ${urlPath}`)
        assert(
          getAttr(portraitTag, 'data-resux-media') === 'img',
          `Portrait on ${urlPath} must render via <ResuxImg>`
        )
        assert((getAttr(portraitTag, 'alt') || '').trim().length > 10, `Portrait alt text missing or too short on ${urlPath}`)
        assert(getAttr(portraitTag, 'width') && getAttr(portraitTag, 'height'), `Portrait missing width/height on ${urlPath}`)
        const portraitSrc = getAttr(portraitTag, 'src') || ''
        const portraitFetchRes = await fetch(`${baseUrl}${portraitSrc}`)
        assert(portraitFetchRes.status === 200, `Failed to fetch <ResuxImg> portrait ${portraitSrc}: status ${portraitFetchRes.status}`)
        const hasPortraitPreload = links.some((l) => {
          if (getAttr(l, 'rel') !== 'preload' || getAttr(l, 'as') !== 'image') return false
          const href = decodeURIComponent(getAttr(l, 'href') || '')
          const imagesrcset = decodeURIComponent(getAttr(l, 'imagesrcset') || '')
          return href.includes('mohamed-portrait.jpg') || imagesrcset.includes('mohamed-portrait.jpg')
        })
        assert(hasPortraitPreload, `Missing portrait preload <link> on ${urlPath}`)
      }

      const footerMatch = /<footer\b[\s\S]*?<\/footer>/i.exec(bodyHtml)
      assert(footerMatch, `Missing <footer> on ${urlPath}`)
      assert(!footerMatch[0].includes('/api/profile'), `Footer on ${urlPath} must not link to /api/profile`)
      const brandLogoImg = extractTags(bodyHtml, /<img\b[^>]*>/gi).find((tag) => {
        const src = getAttr(tag, 'src') || ''
        return decodeURIComponent(src).includes('mohamed-logo.jpg')
      })
      assert(
        brandLogoImg && getAttr(brandLogoImg, 'data-resux-media') === 'img',
        `Header/footer brand logo on ${urlPath} must use <ResuxImg> portrait image`
      )

      const renderedFaqCount = (bodyHtml.match(/class="[^"]*\bfaq-card\b[^"]*"/gi) || []).length
      assert(renderedFaqCount >= 3, `Expected visible .faq-card AEO items on ${urlPath}, found ${renderedFaqCount}`)

      const jsonLdMatches = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
      assert(jsonLdMatches.length >= 1, `Missing JSON-LD on ${urlPath}`)
      let hasPerson = false
      let hasBreadcrumb = false
      let hasSpeakable = false
      let faqCountInSchema = 0
      for (const match of jsonLdMatches) {
        const parsed = JSON.parse(match[1])
        assert(
          parsed['@context'] === 'https://schema.org',
          `Invalid JSON-LD @context on ${urlPath}`
        )
        const nodes = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed]
        for (const node of nodes) {
          if (node['@type'] === 'Person') {
            hasPerson = true
            assert(node.image?.url?.includes('/images/mohamed-portrait.jpg'), `Person JSON-LD image must reference mohamed-portrait.jpg on ${urlPath}`)
          }
          if (node['@type'] === 'BreadcrumbList') hasBreadcrumb = true
          if (node.speakable?.['@type'] === 'SpeakableSpecification') hasSpeakable = true
          if (node['@type'] === 'FAQPage' && Array.isArray(node.mainEntity)) {
            faqCountInSchema += node.mainEntity.length
          }
        }
      }
      assert(hasPerson, `Missing Person JSON-LD on ${urlPath}`)
      assert(hasBreadcrumb, `Missing BreadcrumbList JSON-LD on ${urlPath}`)
      assert(hasSpeakable, `Missing SpeakableSpecification on ${urlPath}`)
      assert(
        faqCountInSchema === renderedFaqCount,
        `FAQPage count (${faqCountInSchema}) does not match visible .faq-card count (${renderedFaqCount}) on ${urlPath}`
      )
    }
  }

  // Legacy query-parameter 301 redirect checks
  for (const [legacyUrl, expectedLocation] of [
    ['/?lang=ar', '/ar'],
    ['/skills?lang=ar', '/ar/skills'],
    ['/about?lang=en', '/about']
  ]) {
    const redirectRes = await fetch(`${baseUrl}${legacyUrl}`, { redirect: 'manual' })
    assert(
      redirectRes.status === 301,
      `Expected HTTP 301 for legacy URL ${legacyUrl}, got ${redirectRes.status}`
    )
    const location = redirectRes.headers.get('location') || ''
    assert(
      location === expectedLocation,
      `Expected Location=${expectedLocation} for ${legacyUrl}, got ${location}`
    )
  }

  // 404 check (EN and AR)
  for (const missingPath of ['/non-existent-portfolio-page', '/ar/non-existent-portfolio-page']) {
    const missingRes = await fetch(`${baseUrl}${missingPath}`)
    assert(missingRes.status === 404, `Expected HTTP 404 for ${missingPath}, got ${missingRes.status}`)
    const missingHtml = await missingRes.text()
    assert(/noindex/i.test(missingHtml), `404 response on ${missingPath} must contain noindex directive`)
  }

  // Static files & API check
  for (const staticPath of [
    '/robots.txt',
    '/sitemap.xml',
    '/llms.txt',
    '/llms-full.txt',
    '/api/profile',
    '/favicon.ico',
    '/favicon-32x32.png',
    '/favicon-192x192.png',
    '/apple-touch-icon.png',
    '/images/mohamed-logo.jpg',
    '/images/mohamed-portrait.jpg',
    '/cv/Mohamed_Abdelrahman_HR_CV_EN.pdf',
    '/cv/Mohamed_Abdelrahman_HR_CV_AR.pdf',
    '/cv/Mohamed_Abdelrahman_HR_CV_EN.docx',
    '/cv/Mohamed_Abdelrahman_HR_CV_AR.docx'
  ]) {
    const res = await fetch(`${baseUrl}${staticPath}`)
    assert(res.status === 200, `Expected 200 for ${staticPath}, got ${res.status}`)
    if (staticPath === '/api/profile') {
      const apiJson = await res.json()
      assert(apiJson.portrait?.url?.includes('/images/mohamed-portrait.jpg'), 'API /api/profile missing portrait url')
      assert(apiJson.locales?.en?.routeFaqs?.about?.items?.length >= 3, 'API /api/profile missing EN routeFaqs')
      assert(apiJson.locales?.ar?.routeFaqs?.skills?.items?.length >= 3, 'API /api/profile missing AR routeFaqs')
    }
  }

  const robotsTxt = await readFile(path.resolve('public/robots.txt'), 'utf8')
  const sitemapXml = await readFile(path.resolve('public/sitemap.xml'), 'utf8')
  const llmsTxt = await readFile(path.resolve('public/llms.txt'), 'utf8')
  for (const route of ROUTES) {
    const enLoc = `${PRODUCTION_ORIGIN}${route}`
    const arLoc = `${PRODUCTION_ORIGIN}${localizeRoutePath(route, 'ar')}`
    assert(sitemapXml.includes(`<loc>${enLoc}</loc>`), `sitemap.xml missing ${enLoc}`)
    assert(sitemapXml.includes(`<loc>${arLoc}</loc>`), `sitemap.xml missing ${arLoc}`)
    assert(llmsTxt.includes(enLoc), `llms.txt missing ${enLoc}`)
  }
  assert(llmsTxt.includes(`${PRODUCTION_ORIGIN}/ar`), 'llms.txt missing /ar root route')
  assert(
    robotsTxt.includes(`Sitemap: ${PRODUCTION_ORIGIN}/sitemap.xml`),
    'robots.txt missing production Sitemap URL'
  )

  console.log('SEO/GEO/AEO/OG validation passed across all 10 localized routes and endpoints.')
}

async function main() {
  const externalBase = parseArgs()
  if (externalBase) {
    await runAudit(externalBase)
    return
  }

  const port = 4179
  const server = spawn(process.execPath, ['.output/server/index.mjs'], {
    env: { ...process.env, PORT: String(port), HOST: '127.0.0.1' },
    stdio: ['ignore', 'pipe', 'pipe']
  })
  server.stderr.on('data', (chunk) => process.stderr.write(chunk))

  try {
    const baseUrl = `http://127.0.0.1:${port}`
    await waitForServer(`${baseUrl}/`)
    await runAudit(baseUrl)
  } finally {
    if (!server.killed) {
      server.kill()
    }
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
