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

useHead(buildPageHead(content.value, 'skills', siteUrl))
</script>

<template>
  <div>
    <PageBanner
      route-key="skills"
      :kicker="content.skills.kicker"
      :title="content.skills.title"
      :subtitle="content.skills.subtitle"
    />
    <SkillsExplorer :show-workflows="true" :show-link-to-page="false" :hide-heading="true" />
    <AeoFaqSection route-faq-key="skills" :surface-alt="true" />
    <ContactHub :show-composer="false" :surface-alt="false" />
  </div>
</template>
