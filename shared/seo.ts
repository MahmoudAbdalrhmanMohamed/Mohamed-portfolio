import type { HeadEntry } from 'resuxjs/runtime'
import type { ProfileContent, RouteKey } from '../data/profile'

export const SITE_URL = 'https://mohamed-abdelrahman-hr.vercel.app'

export const PUBLIC_ROUTE_KEYS: RouteKey[] = [
  'home',
  'about',
  'qualifications',
  'skills',
  'contact'
]

function routeUrls(base: string, path: string, lang: 'en' | 'ar') {
  const normalizedPath = path === '/' ? '/' : path
  const enHref = `${base}${normalizedPath}`
  const arHref =
    normalizedPath === '/' ? `${base}/ar` : `${base}/ar${normalizedPath}`
  const canonical = lang === 'ar' ? arHref : enHref
  return { enHref, arHref, canonical }
}

function buildPersonEntity(content: ProfileContent, base: string) {
  return {
    '@type': 'Person',
    '@id': `${base}/#person`,
    name: 'Mohamed Abdelrahman Mohamed',
    alternateName: 'محمد عبدالرحمن محمد',
    jobTitle: 'Junior HR Specialist',
    description: content.hero.summary,
    url: `${base}/`,
    mainEntityOfPage: `${base}/`,
    image: {
      '@type': 'ImageObject',
      '@id': `${base}/#portrait`,
      url: `${base}${content.portraitUrl}`,
      contentUrl: `${base}${content.portraitUrl}`,
      width: 600,
      height: 800,
      caption: content.portraitAlt
    },
    email: 'mailto:mohamed0101618411424@gmail.com',
    telephone: '+201110968855',
    homeLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Giza',
        addressRegion: 'Giza Governorate',
        addressCountry: 'EG'
      }
    },
    workLocation: {
      '@type': 'Place',
      name: 'Giza & Greater Cairo, Egypt'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+201110968855',
      email: 'mohamed0101618411424@gmail.com',
      contactType: 'recruitment inquiries',
      areaServed: 'EG',
      availableLanguage: ['Arabic', 'English']
    },
    seeks: {
      '@type': 'Demand',
      name: content.targetRoles.join(', ')
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Giza',
      addressRegion: 'Giza Governorate',
      addressCountry: 'EG'
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Pharaohs Higher Institute',
      alternateName: 'معهد الفراعنة العالي',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Giza',
        addressCountry: 'EG'
      }
    },
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'Bachelor of Management Information Systems (MIS)',
        alternateName: 'بكالوريوس نظم معلومات إدارية',
        credentialCategory: 'degree',
        dateCreated: '2025',
        recognizedBy: {
          '@type': 'CollegeOrUniversity',
          name: 'Pharaohs Higher Institute'
        }
      },
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'Occupational Health and Safety Certificate (HSE)',
        alternateName: 'شهادة الصحة والسلامة المهنية',
        credentialCategory: 'certificate'
      }
    ],
    knowsAbout: [
      'Human Resources Administration',
      'Personnel Files Management',
      'Recruitment Support',
      'Interview Coordination',
      'Onboarding Assistance',
      'Attendance and Leave Tracking',
      'Management Information Systems (MIS)',
      'HRIS and ATS Readiness',
      'Occupational Health and Safety (HSE)',
      'Microsoft Office Suite'
    ],
    knowsLanguage: [
      { '@type': 'Language', name: 'Arabic', alternateName: 'ar' },
      { '@type': 'Language', name: 'English', alternateName: 'en' }
    ]
  }
}

function buildBreadcrumbList(
  content: ProfileContent,
  routeKey: RouteKey,
  base: string,
  canonical: string
) {
  const homeUrl = content.lang === 'ar' ? `${base}/ar` : `${base}/`
  const elements: Array<Record<string, unknown>> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: content.routes.home.breadcrumbLabel,
      item: homeUrl
    }
  ]

  if (routeKey !== 'home') {
    elements.push({
      '@type': 'ListItem',
      position: 2,
      name: content.routes[routeKey].breadcrumbLabel,
      item: canonical
    })
  }

  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonical}#breadcrumb`,
    itemListElement: elements
  }
}

function buildRouteSpecificGraphNodes(
  content: ProfileContent,
  routeKey: RouteKey,
  base: string,
  canonical: string
): Array<Record<string, unknown>> {
  const inLanguage = content.lang === 'ar' ? 'ar-EG' : 'en'
  const routeMeta = content.routes[routeKey]
  const pageImageNode = {
    '@type': 'ImageObject',
    url: `${base}${routeMeta.ogImage}`,
    width: 1200,
    height: 630,
    caption: routeMeta.ogImageAlt
  }
  const speakableNode = {
    '@type': 'SpeakableSpecification',
    cssSelector: ['.aeo-summary', '.aeo-answer']
  }
  const faqSource =
    routeKey === 'home' || routeKey === 'contact'
      ? content.faq.items
      : content.routeFaqs[routeKey].items
  const faqNode = {
    '@type': 'FAQPage',
    '@id': `${canonical}#faq`,
    inLanguage,
    mainEntity: faqSource.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  }

  if (routeKey === 'home') {
    return [
      {
        '@type': 'ProfilePage',
        '@id': `${canonical}#profilepage`,
        url: canonical,
        name: routeMeta.metaTitle,
        description: routeMeta.metaDescription,
        inLanguage,
        dateModified: '2026-12-06',
        primaryImageOfPage: pageImageNode,
        isPartOf: { '@id': `${base}/#website` },
        mainEntity: { '@id': `${base}/#person` },
        speakable: speakableNode
      },
      faqNode
    ]
  }

  if (routeKey === 'about') {
    return [
      {
        '@type': 'AboutPage',
        '@id': `${canonical}#aboutpage`,
        url: canonical,
        name: routeMeta.metaTitle,
        description: routeMeta.metaDescription,
        inLanguage,
        dateModified: '2026-12-06',
        primaryImageOfPage: pageImageNode,
        isPartOf: { '@id': `${base}/#website` },
        mainEntity: { '@id': `${base}/#person` },
        speakable: speakableNode
      },
      faqNode
    ]
  }

  if (routeKey === 'qualifications') {
    return [
      {
        '@type': 'WebPage',
        '@id': `${canonical}#qualifications`,
        url: canonical,
        name: routeMeta.metaTitle,
        description: routeMeta.metaDescription,
        inLanguage,
        dateModified: '2026-12-06',
        primaryImageOfPage: pageImageNode,
        isPartOf: { '@id': `${base}/#website` },
        about: { '@id': `${base}/#person` },
        speakable: speakableNode
      },
      {
        '@type': 'ItemList',
        '@id': `${canonical}#credentials-list`,
        name: content.qualifications.title,
        itemListElement: content.qualifications.timeline.map((milestone, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: milestone.title,
          description: milestone.detail
        }))
      },
      faqNode
    ]
  }

  if (routeKey === 'skills') {
    return [
      {
        '@type': 'CollectionPage',
        '@id': `${canonical}#skills`,
        url: canonical,
        name: routeMeta.metaTitle,
        description: routeMeta.metaDescription,
        inLanguage,
        dateModified: '2026-12-06',
        primaryImageOfPage: pageImageNode,
        isPartOf: { '@id': `${base}/#website` },
        about: { '@id': `${base}/#person` },
        speakable: speakableNode
      },
      {
        '@type': 'ItemList',
        '@id': `${canonical}#competency-groups`,
        name: content.skills.title,
        itemListElement: content.skills.groups.map((group, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: group.title,
          description: group.items.join(', ')
        }))
      },
      faqNode
    ]
  }

  return [
    {
      '@type': 'ContactPage',
      '@id': `${canonical}#contactpage`,
      url: canonical,
      name: routeMeta.metaTitle,
      description: routeMeta.metaDescription,
      inLanguage,
      dateModified: '2026-12-06',
      primaryImageOfPage: pageImageNode,
      isPartOf: { '@id': `${base}/#website` },
      mainEntity: { '@id': `${base}/#person` },
      speakable: speakableNode
    },
    faqNode
  ]
}

/**
 * Builds complete SEO, GEO, AEO, OpenGraph, Twitter Card, hreflang,
 * JSON-LD @graph, and locale-matched font preload tags for any public route.
 */
export function buildPageHead(
  content: ProfileContent,
  routeKey: RouteKey,
  siteUrl: string = SITE_URL
): HeadEntry {
  const base = siteUrl.replace(/\/$/, '')
  const routeMeta = content.routes[routeKey]
  const { canonical } = routeUrls(base, routeMeta.path, content.lang)
  const ogImageUrl = `${base}${routeMeta.ogImage}`
  const inLanguage = content.lang === 'ar' ? 'ar-EG' : 'en'

  const fontPreloads =
    content.lang === 'ar'
      ? [
          {
            rel: 'preload',
            as: 'font',
            type: 'font/woff2',
            href: '/fonts/cairo-arabic-wght-normal.woff2',
            crossorigin: 'anonymous'
          },
          {
            rel: 'preload',
            as: 'font',
            type: 'font/woff2',
            href: '/fonts/cairo-latin-wght-normal.woff2',
            crossorigin: 'anonymous'
          }
        ]
      : []

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${base}/#website`,
        url: `${base}/`,
        name: content.siteName,
        inLanguage: ['en', 'ar-EG'],
        publisher: { '@id': `${base}/#person` }
      },
      buildPersonEntity(content, base),
      buildBreadcrumbList(content, routeKey, base, canonical),
      ...buildRouteSpecificGraphNodes(content, routeKey, base, canonical)
    ]
  }

  const profileMeta =
    routeKey === 'home'
      ? [
          { property: 'profile:first_name', content: 'Mohamed' },
          { property: 'profile:last_name', content: 'Abdelrahman Mohamed' }
        ]
      : []

  return {
    htmlAttrs: {
      lang: inLanguage,
      dir: content.dir
    },
    title: routeMeta.metaTitle,
    meta: [
      { name: 'description', content: routeMeta.metaDescription },
      {
        name: 'keywords',
        content:
          'Mohamed Abdelrahman Mohamed, Junior HR Specialist Egypt, Entry Level HR Giza, HR Coordinator Cairo, MIS Graduate Pharaohs Higher Institute, HSE Certified HR, محمد عبدالرحمن محمد, أخصائي موارد بشرية مبتدئ'
      },
      { name: 'author', content: 'Mohamed Abdelrahman Mohamed' },
      {
        name: 'robots',
        content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      },
      {
        name: 'googlebot',
        content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      },
      {
        name: 'bingbot',
        content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      },
      { property: 'og:type', content: routeKey === 'home' ? 'profile' : 'website' },
      { property: 'og:site_name', content: content.siteName },
      { property: 'og:locale', content: content.lang === 'ar' ? 'ar_EG' : 'en_US' },
      { property: 'og:locale:alternate', content: content.lang === 'ar' ? 'en_US' : 'ar_EG' },
      { property: 'og:title', content: routeMeta.metaTitle },
      { property: 'og:description', content: routeMeta.metaDescription },
      { property: 'og:url', content: canonical },
      { property: 'og:image', content: ogImageUrl },
      { property: 'og:image:type', content: 'image/jpeg' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: routeMeta.ogImageAlt },
      ...profileMeta,
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: routeMeta.metaTitle },
      { name: 'twitter:description', content: routeMeta.metaDescription },
      { name: 'twitter:image', content: ogImageUrl },
      { name: 'twitter:image:alt', content: routeMeta.ogImageAlt }
    ],
    link: [
      ...fontPreloads,
      ...(routeKey === 'home' || routeKey === 'about'
        ? [
            {
              rel: 'preload',
              as: 'image',
              href: content.portraitUrl,
              fetchpriority: 'high'
            }
          ]
        : [])
    ],
    script: [
      {
        key: 'portfolio-schema-graph',
        type: 'application/ld+json',
        innerHTML: JSON.stringify(jsonLdGraph).replace(/</g, '\\u003c')
      }
    ]
  }
}

/** Builds noindex head metadata for error and 404 responses. */
export function buildErrorHead(content: ProfileContent, statusCode: number): HeadEntry {
  const code = Number.isFinite(statusCode) && statusCode > 0 ? statusCode : 404
  return {
    htmlAttrs: {
      lang: content.lang === 'ar' ? 'ar-EG' : 'en',
      dir: content.dir
    },
    title: `${code} — ${content.errorPage.badge} | ${content.shortName}`,
    meta: [
      { name: 'description', content: content.errorPage.notFoundDesc },
      { name: 'robots', content: 'noindex, nofollow' },
      { name: 'googlebot', content: 'noindex, nofollow' },
      { name: 'bingbot', content: 'noindex, nofollow' }
    ]
  }
}
