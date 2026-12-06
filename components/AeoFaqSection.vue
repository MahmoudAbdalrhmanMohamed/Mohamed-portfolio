<script setup lang="ts">
import {
  getProfileContent,
  normalizePortfolioLocale
} from '../composables/usePortfolioI18n'

const props = defineProps<{
  routeFaqKey?: 'about' | 'qualifications' | 'skills'
  surfaceAlt?: boolean
}>()

const { locale } = useI18n()
const currentLocale = computed(() => normalizePortfolioLocale(locale.value))
const content = computed(() => getProfileContent(currentLocale.value))
const activeFaq = computed(() =>
  props.routeFaqKey ? content.value.routeFaqs[props.routeFaqKey] : content.value.faq
)
</script>

<template>
  <section id="faq" class="section" :class="{ 'section-alt': props.surfaceAlt !== false }">
    <div class="container">
      <div class="section-head" data-reveal="visible">
        <span class="kicker">
          <UiIcon name="book-open" size="15" />
          <span>{{ activeFaq.kicker }}</span>
        </span>
        <h2 class="section-h2">{{ activeFaq.title }}</h2>
        <p class="section-lead">{{ activeFaq.subtitle }}</p>
      </div>

      <div class="faq-stack" data-reveal="visible">
        <details
          v-for="(item, idx) in activeFaq.items"
          :key="item.q"
          class="faq-card"
          :open="idx === 0"
        >
          <summary class="faq-summary">
            <span>{{ item.q }}</span>
            <span class="faq-chevron">
              <UiIcon :key="`faq-chevron-${item.q}`" name="chevron-down" size="18" />
            </span>
          </summary>
          <p class="faq-answer aeo-answer">{{ item.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>
