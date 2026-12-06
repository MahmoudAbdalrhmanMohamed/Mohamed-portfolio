<script setup lang="ts">
import type { RouteKey } from '../data/profile'
import { SITE_URL, buildPageHead } from '../shared/seo'
import {
  PORTFOLIO_ROUTE_KEY,
  getProfileContent,
  normalizePortfolioLocale
} from '../composables/usePortfolioI18n'

const { locale } = useI18n()
const activeRouteKey = useGlobalState<RouteKey>(PORTFOLIO_ROUTE_KEY, () => 'home')
activeRouteKey.value = 'home'

const currentLocale = computed(() => normalizePortfolioLocale(locale.value))
const content = computed(() => getProfileContent(currentLocale.value))
const config = useRuntimeConfig()
const siteUrl = (config?.public?.siteUrl as string) || SITE_URL

useHead(buildPageHead(content.value, 'home', siteUrl))
</script>

<template>
  <div>
    <HeroSection />
    <ValuePillarsSection />
    <CredentialsSection :show-timeline="true" :show-link-to-page="true" />
    <SkillsExplorer :show-workflows="true" :show-link-to-page="true" />
    <AeoFaqSection />
    <ContactHub :show-composer="false" :surface-alt="false" />
  </div>
</template>
