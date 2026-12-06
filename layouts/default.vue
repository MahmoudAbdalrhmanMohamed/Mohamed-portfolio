<script setup lang="ts">
import { PORTFOLIO_TOAST_KEY } from '../composables/usePortfolioI18n'

const { dir, t } = useI18n()
const toastMessage = useGlobalState<string>(PORTFOLIO_TOAST_KEY, () => '')
const toastText = computed(() => toastMessage.value)
</script>

<template>
  <ClientEnhance
    as="div"
    name="page-scroller"
    trigger="page-load"
    class="site-shell"
    :dir="dir"
  >
    <div class="scroll-progress-track" aria-hidden="true">
      <div id="scroll-progress-bar" class="scroll-progress-bar" />
    </div>
    <a href="#main-content" class="skip-link">{{
      t('accessibility.skipToContent')
    }}</a>
    <SiteHeader />
    <main id="main-content" tabindex="-1">
      <slot />
    </main>
    <SiteFooter />
    <button
      id="back-to-top-btn"
      type="button"
      class="back-to-top-btn"
      :aria-label="t('scroller.backToTop')"
      :title="t('scroller.backToTop')"
      hidden
    >
      <UiIcon name="arrow-up" size="18" />
    </button>
    <div
      v-if="toastText"
      class="toast-banner"
      role="status"
      aria-live="polite"
    >
      <UiIcon name="check-circle" size="18" />
      <span>{{ toastText }}</span>
    </div>
  </ClientEnhance>
</template>
