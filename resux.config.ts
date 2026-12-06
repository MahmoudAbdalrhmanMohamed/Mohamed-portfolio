import { defineResuxConfig } from 'resuxjs'

const LATIN_UNICODE_RANGE =
  'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD'

const ARABIC_UNICODE_RANGE =
  'U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC4, U+10EFC-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1'

export default defineResuxConfig({
  modules: [
    'resux:security',
    'resux:performance',
    [
      'resuxjs/i18n',
      {
        defaultLocale: 'en',
        fallbackLocale: 'en',
        strategy: 'prefix_except_default',
        locales: [
          { code: 'en', name: 'English', dir: 'ltr' },
          { code: 'ar', name: 'العربية', dir: 'rtl' }
        ],
        seo: { hreflang: true },
        messages: {
          en: () => import('./locales/en.json'),
          ar: () => import('./locales/ar.json')
        }
      }
    ],
    [
      'resuxjs/fonts',
      {
        autoScan: false,
        providers: { google: false },
        families: [
          {
            name: 'Plus Jakarta Sans',
            provider: 'local',
            src: '/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
            weight: '200..800',
            style: 'normal',
            display: 'swap',
            preload: true,
            unicodeRange: LATIN_UNICODE_RANGE,
            fallbacks: ['Arial']
          },
          {
            name: 'Newsreader',
            provider: 'local',
            src: '/fonts/newsreader-latin-opsz-normal.woff2',
            weight: '200..800',
            style: 'normal',
            display: 'swap',
            preload: true,
            unicodeRange: LATIN_UNICODE_RANGE,
            fallbacks: ['Georgia']
          },
          {
            name: 'Cairo',
            provider: 'local',
            display: 'swap',
            preload: false,
            fallbacks: ['Arial'],
            faces: [
              {
                src: '/fonts/cairo-arabic-wght-normal.woff2',
                weight: '200..1000',
                style: 'normal',
                unicodeRange: ARABIC_UNICODE_RANGE,
                preload: false
              },
              {
                src: '/fonts/cairo-latin-wght-normal.woff2',
                weight: '200..1000',
                style: 'normal',
                unicodeRange: LATIN_UNICODE_RANGE,
                preload: false
              }
            ]
          }
        ]
      }
    ],
    [
      'resuxjs/icons',
      {
        mode: 'svg',
        ssr: true,
        customCollectionsDir: 'assets/icons'
      }
    ]
  ],
  router: {
    viewTransition: true
  },
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      meta: [
        { name: 'theme-color', content: '#144534' }
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon-192x192.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }
      ]
    }
  },
  css: ['/styles.css'],
  runtimeConfig: {
    public: {
      siteUrl:
        (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env
          ?.NUXT_PUBLIC_SITE_URL || 'https://mohamed-abdelrahman-hr.vercel.app',
      image: {
        format: 'webp',
        quality: 86,
        cache: '30d',
        densities: [1, 2]
      }
    }
  },
  nitro: {
    prerender: {
      routes: [
        '/',
        '/about',
        '/qualifications',
        '/skills',
        '/contact',
        '/ar',
        '/ar/about',
        '/ar/qualifications',
        '/ar/skills',
        '/ar/contact',
        '/api/profile'
      ]
    }
  }
})
