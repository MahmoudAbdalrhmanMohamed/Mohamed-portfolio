<script setup lang="ts">
import {
  getProfileContent,
  normalizePortfolioLocale
} from '../composables/usePortfolioI18n'

const { locale } = useI18n()
const currentLocale = computed(() => normalizePortfolioLocale(locale.value))
const content = computed(() => getProfileContent(currentLocale.value))
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="section-head" data-reveal="visible">
        <span class="kicker">
          <UiIcon name="layers" size="15" />
          <span>{{ content.pillars.kicker }}</span>
        </span>
        <h2 class="section-h2">{{ content.pillars.title }}</h2>
        <p class="section-lead">{{ content.pillars.subtitle }}</p>
      </div>

      <div class="grid-3">
        <article
          v-for="(pillar, idx) in content.pillars.items"
          :key="pillar.id"
          class="surface-card"
          :class="{ 'surface-card-featured': idx === 0 }"
          data-reveal="visible"
        >
          <div class="card-top-row">
            <span class="icon-badge" :class="{ 'icon-badge-brass': idx === 2 }">
              <UiIcon :key="`pillar-icon-${pillar.id}`" :name="pillar.icon" size="20" />
            </span>
            <span class="badge-pill" :class="idx === 2 ? 'badge-pill-brass' : 'badge-pill-accent'">
              {{ pillar.badge }}
            </span>
          </div>

          <h3 class="card-title">{{ pillar.title }}</h3>
          <p class="card-body">{{ pillar.summary }}</p>

          <ul class="check-list">
            <li v-for="point in pillar.points" :key="point">
              <UiIcon :key="`pillar-point-${point}`" name="check" size="16" />
              <span>{{ point }}</span>
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
