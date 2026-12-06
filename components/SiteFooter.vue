<script setup lang="ts">
import type { RouteKey } from '../data/profile'
import {
  PORTFOLIO_ROUTE_KEY,
  getProfileContent,
  normalizePortfolioLocale
} from '../composables/usePortfolioI18n'

const { locale, localePath } = useI18n()
const currentLocale = computed(() => normalizePortfolioLocale(locale.value))
const activeRouteKey = useGlobalState<RouteKey>(PORTFOLIO_ROUTE_KEY, () => 'home')
const content = computed(() => getProfileContent(currentLocale.value))

const footerNavItems = computed(() => [
  { key: 'home' as RouteKey, label: content.value.nav.home, to: localePath('/') },
  { key: 'about' as RouteKey, label: content.value.nav.about, to: localePath('/about') },
  {
    key: 'qualifications' as RouteKey,
    label: content.value.nav.qualifications,
    to: localePath('/qualifications')
  },
  { key: 'skills' as RouteKey, label: content.value.nav.skills, to: localePath('/skills') },
  { key: 'contact' as RouteKey, label: content.value.nav.contact, to: localePath('/contact') }
])

function selectFooterRoute(key: RouteKey) {
  activeRouteKey.value = key
}
</script>

<template>
  <footer class="site-footer ink-surface">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="brand-link">
            <span class="brand-monogram" aria-hidden="true">{{ content.monogram }}</span>
            <div class="brand-copy">
              <span class="brand-name" style="color: var(--text-on-ink)">{{ content.name }}</span>
              <span class="brand-role" style="color: var(--text-on-ink-muted)">{{ content.role }}</span>
            </div>
          </div>
          <p class="footer-tagline">{{ content.footer.tagline }}</p>
        </div>

        <div>
          <h2 class="footer-col-title">{{ content.footer.quickLinksTitle }}</h2>
          <ul class="footer-links">
            <li v-for="item in footerNavItems" :key="item.key">
              <ResuxLink
                :to="item.to"
                :view-transition="true"
                @click="selectFooterRoute(item.key)"
              >
                {{ item.label }}
              </ResuxLink>
            </li>
          </ul>
        </div>

        <div>
          <h2 class="footer-col-title">{{ content.footer.credentialsTitle }}</h2>
          <ul class="footer-links">
            <li v-for="cv in content.contact.cvItems" :key="cv.href">
              <a :href="cv.href" download>
                <UiIcon :key="`footer-cv-icon-${cv.href}`" name="file-text" size="15" />
                <span>{{ cv.title }} ({{ cv.format }})</span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 class="footer-col-title">{{ content.footer.directTitle }}</h2>
          <ul class="footer-links">
            <li>
              <a :href="content.phoneHref">
                <UiIcon name="phone" size="15" />
                <span dir="ltr">{{ content.phoneDisplay }}</span>
              </a>
            </li>
            <li>
              <a :href="content.whatsappHref" target="_blank" rel="noopener noreferrer">
                <UiIcon name="message-circle" size="15" />
                <span>{{ content.contact.whatsappLabel }}</span>
              </a>
            </li>
            <li>
              <a :href="`mailto:${content.email}`">
                <UiIcon name="mail" size="15" />
                <span dir="ltr" style="overflow-wrap: break-word">{{ content.email }}</span>
              </a>
            </li>
            <li>
              <a href="/api/profile" target="_blank" rel="noopener noreferrer">
                <UiIcon name="database" size="15" />
                <span>JSON Profile API</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>{{ content.footer.copyright }}</span>
        <span>{{ content.availability }}</span>
      </div>
    </div>
  </footer>
</template>
