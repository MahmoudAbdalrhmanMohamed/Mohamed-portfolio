<script setup lang="ts">
import type { RouteKey } from '../data/profile'
import {
  getProfileContent,
  normalizePortfolioLocale,
  resolveRouteKeyFromPath
} from '../composables/usePortfolioI18n'

const route = useRoute()
const { locale, localePath, switchLocalePath, t } = useI18n()
const activeRouteKey = ref<RouteKey>(resolveRouteKeyFromPath(route?.path))
const mobileMenuOpen = ref(false)

const currentLocale = computed(() => normalizePortfolioLocale(locale.value))
const currentRouteKey = computed(() => activeRouteKey.value)
const content = computed(() => getProfileContent(currentLocale.value))
const switchLangHref = computed(() =>
  switchLocalePath(currentLocale.value === 'en' ? 'ar' : 'en')
)

const cvPdfHref = computed(() =>
  currentLocale.value === 'ar'
    ? '/cv/Mohamed_Abdelrahman_HR_CV_AR.pdf'
    : '/cv/Mohamed_Abdelrahman_HR_CV_EN.pdf'
)

const navItems = computed(() => [
  {
    key: 'home' as RouteKey,
    label: content.value.nav.home,
    to: localePath('/')
  },
  {
    key: 'about' as RouteKey,
    label: content.value.nav.about,
    to: localePath('/about')
  },
  {
    key: 'qualifications' as RouteKey,
    label: content.value.nav.qualifications,
    to: localePath('/qualifications')
  },
  {
    key: 'skills' as RouteKey,
    label: content.value.nav.skills,
    to: localePath('/skills')
  },
  {
    key: 'contact' as RouteKey,
    label: content.value.nav.contact,
    to: localePath('/contact')
  }
])

function toggleMobileMenu() {
  if (typeof window !== 'undefined') {
    activeRouteKey.value = resolveRouteKeyFromPath(window.location.pathname)
  }
  mobileMenuOpen.value = !mobileMenuOpen.value
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
}

function handleNavSelect(key: RouteKey) {
  activeRouteKey.value = key
  mobileMenuOpen.value = false
}
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <ResuxLink
        :to="localePath('/')"
        :view-transition="true"
        class="brand-link"
        :aria-label="content.name"
        @click="handleNavSelect('home')"
      >
        <BrandLogo loading="eager" />
        <span class="brand-copy">
          <span class="brand-name">{{ content.shortName }}</span>
          <span class="brand-role">{{ content.role }}</span>
        </span>
      </ResuxLink>

      <nav
        class="desktop-nav"
        :aria-label="t('nav.primaryLabel')"
      >
        <ResuxLink
          v-for="item in navItems"
          :key="item.key"
          :to="item.to"
          :view-transition="true"
          class="nav-link"
          :aria-current="currentRouteKey === item.key ? 'page' : undefined"
          @click="handleNavSelect(item.key)"
        >
          {{ item.label }}
        </ResuxLink>
      </nav>

      <div class="header-actions">
        <ResuxLink
          :to="switchLangHref"
          :view-transition="true"
          class="btn btn-secondary btn-sm lang-toggle-btn"
          :aria-label="t('locale.switchAria')"
          @click="closeMobileMenu"
        >
          <UiIcon name="languages" size="16" />
          <span>{{ t('locale.switchLabel') }}</span>
        </ResuxLink>

        <a
          :href="cvPdfHref"
          download
          class="btn btn-primary btn-sm header-cv-btn"
        >
          <UiIcon name="download" size="16" />
          <span>{{ content.nav.downloadCv }}</span>
        </a>

        <button
          type="button"
          class="icon-btn mobile-menu-trigger"
          :aria-label="mobileMenuOpen ? content.nav.closeMenu : content.nav.openMenu"
          :aria-expanded="mobileMenuOpen ? 'true' : 'false'"
          aria-controls="mobile-nav-drawer"
          @click="toggleMobileMenu"
        >
          <UiIcon :name="mobileMenuOpen ? 'x' : 'menu'" size="20" />
        </button>
      </div>
    </div>

    <div
      v-if="mobileMenuOpen"
      id="mobile-nav-drawer"
      class="mobile-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      :aria-label="content.nav.mobileNavTitle"
      @click.self="closeMobileMenu"
      @keydown.escape="closeMobileMenu"
    >
      <div class="mobile-drawer-panel">
        <div class="mobile-drawer-head">
          <span class="mobile-drawer-title">{{ content.nav.mobileNavTitle }}</span>
          <button
            type="button"
            class="icon-btn mobile-drawer-close-btn"
            :aria-label="content.nav.closeMenu"
            @click="closeMobileMenu"
          >
            <UiIcon name="x" size="20" />
          </button>
        </div>

        <nav class="mobile-drawer-nav" :aria-label="content.nav.mobileNavTitle">
          <ResuxLink
            v-for="item in navItems"
            :key="item.key"
            :to="item.to"
            :view-transition="true"
            class="mobile-nav-item"
            :aria-current="currentRouteKey === item.key ? 'page' : undefined"
            @click="handleNavSelect(item.key)"
          >
            <span>{{ item.label }}</span>
            <UiIcon :key="`mobile-nav-icon-${item.key}`" :name="content.dir === 'rtl' ? 'arrow-left' : 'arrow-right'" size="16" />
          </ResuxLink>
        </nav>

        <div class="mobile-drawer-footer">
          <a :href="cvPdfHref" download class="btn btn-primary">
            <UiIcon name="download" size="16" />
            <span>{{ content.hero.primaryCta }}</span>
          </a>
          <a :href="content.whatsappHref" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
            <UiIcon name="message-circle" size="16" />
            <span>{{ content.contact.whatsappLabel }}</span>
          </a>
          <a :href="content.phoneHref" class="btn btn-ghost">
            <UiIcon name="phone" size="16" />
            <span dir="ltr">{{ content.phoneDisplay }}</span>
          </a>
        </div>
      </div>
    </div>
  </header>
</template>
