<script setup lang="ts">
import { SITE_URL, buildPageHead } from '../shared/seo'
import {
  getProfileContent,
  normalizePortfolioLocale
} from '../composables/usePortfolioI18n'

const { locale } = useI18n()

const currentLocale = computed(() => normalizePortfolioLocale(locale.value))
const content = computed(() => getProfileContent(currentLocale.value))
const config = useRuntimeConfig()
const siteUrl = (config?.public?.siteUrl as string) || SITE_URL

useHead(buildPageHead(content.value, 'contact', siteUrl))
</script>

<template>
  <div>
    <PageBanner
      route-key="contact"
      :kicker="content.contact.kicker"
      :title="content.contact.title"
      :subtitle="content.contact.subtitle"
    />
    <ContactHub :show-composer="true" :surface-alt="false" :hide-heading="true" />
    <AeoFaqSection />
  </div>
</template>
