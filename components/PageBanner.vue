<script setup lang="ts">
import type { RouteKey } from '../data/profile'
import {
  getProfileContent,
  normalizePortfolioLocale
} from '../composables/usePortfolioI18n'

const props = defineProps<{
  kicker: string
  title: string
  subtitle: string
  routeKey: RouteKey
}>()

const { locale, localePath, t } = useI18n()
const currentLocale = computed(() => normalizePortfolioLocale(locale.value))
const content = computed(() => getProfileContent(currentLocale.value))
const currentLabel = computed(() => content.value.routes[props.routeKey].breadcrumbLabel)
</script>

<template>
  <section class="page-banner">
    <div class="container">
      <nav
        class="breadcrumb-nav"
        :aria-label="t('nav.breadcrumbLabel')"
      >
        <ResuxLink :to="localePath('/')" :view-transition="true">
          {{ content.routes.home.breadcrumbLabel }}
        </ResuxLink>
        <span class="breadcrumb-sep" aria-hidden="true">/</span>
        <span aria-current="page">{{ currentLabel }}</span>
      </nav>

      <span class="kicker">
        <UiIcon name="compass" size="15" />
        <span>{{ props.kicker }}</span>
      </span>

      <h1 class="display-h1 page-banner-title">{{ props.title }}</h1>
      <p class="section-lead">{{ props.subtitle }}</p>
    </div>
  </section>
</template>
