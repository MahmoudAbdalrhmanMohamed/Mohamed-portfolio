<script setup lang="ts">
import { buildErrorHead } from './shared/seo'
import {
  getProfileContent,
  normalizePortfolioLocale,
  resolveLocaleFromPath
} from './composables/usePortfolioI18n'

const props = defineProps<{
  error?: {
    statusCode?: number
    statusMessage?: string
    message?: string
  }
}>()

const route = useRoute()
const { locale, localePath } = useI18n()
const detectedLocale = computed(() =>
  resolveLocaleFromPath(route?.path) === 'ar'
    ? 'ar'
    : normalizePortfolioLocale(locale.value)
)
const content = computed(() => getProfileContent(detectedLocale.value))
const homeHref = computed(() =>
  detectedLocale.value === 'ar' ? '/ar' : localePath('/')
)
const contactHref = computed(() =>
  detectedLocale.value === 'ar' ? '/ar/contact' : localePath('/contact')
)
const statusCode = computed(() => props.error?.statusCode ?? 404)

useHead(buildErrorHead(content.value, statusCode.value))
</script>

<template>
  <div class="error-shell" :dir="content.dir">
    <main class="error-card">
      <div>
        <span class="badge-pill badge-pill-brass tabular-nums">
          {{ statusCode }} · {{ content.errorPage.badge }}
        </span>
      </div>
      <h1 class="section-h2">
        {{ statusCode === 404 ? content.errorPage.notFoundTitle : content.errorPage.genericTitle }}
      </h1>
      <p class="section-lead">{{ content.errorPage.notFoundDesc }}</p>
      <div class="hero-cta-group">
        <ResuxLink :to="homeHref" class="btn btn-primary">
          <UiIcon :name="content.dir === 'rtl' ? 'arrow-right' : 'arrow-left'" size="16" />
          <span>{{ content.errorPage.backHome }}</span>
        </ResuxLink>
        <ResuxLink :to="contactHref" class="btn btn-secondary">
          <UiIcon name="mail" size="16" />
          <span>{{ content.errorPage.goContact }}</span>
        </ResuxLink>
        <ResuxLink to="/ar" class="btn btn-ghost" lang="ar" dir="rtl">
          <span>الرئيسية (العربية)</span>
        </ResuxLink>
      </div>
    </main>
  </div>
</template>
