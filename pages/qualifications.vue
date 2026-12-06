<script setup lang="ts">
import type { RouteKey } from '../data/profile'
import { SITE_URL, buildPageHead } from '../shared/seo'
import {
  PORTFOLIO_ROUTE_KEY,
  getProfileContent,
  normalizePortfolioLocale
} from '../composables/usePortfolioI18n'

const { locale } = useI18n()
const activeRouteKey = useGlobalState<RouteKey>(PORTFOLIO_ROUTE_KEY, () => 'qualifications')
activeRouteKey.value = 'qualifications'

const currentLocale = computed(() => normalizePortfolioLocale(locale.value))
const content = computed(() => getProfileContent(currentLocale.value))
const config = useRuntimeConfig()
const siteUrl = (config?.public?.siteUrl as string) || SITE_URL

useHead(buildPageHead(content.value, 'qualifications', siteUrl))
</script>

<template>
  <div>
    <PageBanner
      route-key="qualifications"
      :kicker="content.qualifications.kicker"
      :title="content.qualifications.title"
      :subtitle="content.qualifications.subtitle"
    />
    <CredentialsSection :show-timeline="true" :show-link-to-page="false" :hide-heading="true" />
    <AeoFaqSection route-faq-key="qualifications" :surface-alt="false" />
    <ContactHub :show-composer="false" :surface-alt="true" />
  </div>
</template>
