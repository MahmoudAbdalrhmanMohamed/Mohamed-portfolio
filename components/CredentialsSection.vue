<script setup lang="ts">
import {
  getProfileContent,
  normalizePortfolioLocale
} from '../composables/usePortfolioI18n'

const props = defineProps<{
  showTimeline?: boolean
  showLinkToPage?: boolean
  hideHeading?: boolean
}>()

const { locale, localePath } = useI18n()
const currentLocale = computed(() => normalizePortfolioLocale(locale.value))
const content = computed(() => getProfileContent(currentLocale.value))
</script>

<template>
  <section id="qualifications" class="section section-alt">
    <div class="container">
      <div v-if="!props.hideHeading" class="section-head-row" data-reveal="visible">
        <div class="section-head">
          <span class="kicker">
            <UiIcon name="graduation-cap" size="15" />
            <span>{{ content.qualifications.kicker }}</span>
          </span>
          <h2 class="section-h2">{{ content.qualifications.title }}</h2>
          <p class="section-lead">{{ content.qualifications.subtitle }}</p>
        </div>

        <ResuxLink
          v-if="props.showLinkToPage"
          :to="localePath('/qualifications')"
          :view-transition="true"
          class="btn btn-secondary btn-sm"
        >
          <span>{{ content.nav.qualifications }}</span>
          <UiIcon :name="content.dir === 'rtl' ? 'arrow-left' : 'arrow-right'" size="15" />
        </ResuxLink>
      </div>

      <div class="grid-3">
        <article class="surface-card surface-card-featured" data-reveal="visible">
          <div class="card-top-row">
            <span class="icon-badge">
              <UiIcon name="graduation-cap" size="20" />
            </span>
            <span class="badge-pill badge-pill-accent">
              {{ content.qualifications.gradYear }}
            </span>
          </div>
          <div class="kicker">{{ content.qualifications.educationHeading }}</div>
          <h3 class="card-title">{{ content.qualifications.degree }}</h3>
          <p class="card-meta">{{ content.qualifications.institution }}</p>
          <div>
            <span class="badge-pill badge-pill-brass">
              {{ content.qualifications.gradeLabel }}: {{ content.qualifications.gradeValue }}
            </span>
          </div>
          <ul class="check-list">
            <li v-for="item in content.qualifications.educationHighlights" :key="item">
              <UiIcon :key="`edu-${item}`" name="check" size="16" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>

        <article class="surface-card" data-reveal="visible">
          <div class="card-top-row">
            <span class="icon-badge">
              <UiIcon name="shield-check" size="20" />
            </span>
            <span class="badge-pill badge-pill-accent">HSE</span>
          </div>
          <div class="kicker">{{ content.qualifications.certHeading }}</div>
          <h3 class="card-title">{{ content.qualifications.certTitle }}</h3>
          <p class="card-meta">{{ content.qualifications.certIssuerNote }}</p>
          <p class="card-body">{{ content.qualifications.certDesc }}</p>
          <ul class="check-list">
            <li v-for="item in content.qualifications.certHighlights" :key="item">
              <UiIcon :key="`cert-${item}`" name="check" size="16" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>

        <article class="surface-card" data-reveal="visible">
          <div class="card-top-row">
            <span class="icon-badge icon-badge-brass">
              <UiIcon name="award" size="20" />
            </span>
            <span class="badge-pill badge-pill-brass">
              {{ content.qualifications.militaryPeriod }}
            </span>
          </div>
          <div class="kicker kicker-brass">{{ content.qualifications.militaryHeading }}</div>
          <h3 class="card-title">{{ content.qualifications.militaryTitle }}</h3>
          <p class="card-meta">{{ content.qualifications.militaryBadge }}</p>
          <p class="card-body">{{ content.qualifications.militaryDesc }}</p>
          <ul class="check-list">
            <li v-for="item in content.qualifications.militaryHighlights" :key="item">
              <UiIcon :key="`mil-${item}`" name="check" size="16" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>
      </div>

      <div v-if="props.showTimeline" class="timeline-wrap" data-reveal="visible">
        <div class="section-head" style="margin-bottom: 0">
          <span class="kicker">
            <UiIcon name="compass" size="15" />
            <span>{{ content.qualifications.timelineTitle }}</span>
          </span>
          <p class="section-lead">{{ content.qualifications.timelineSubtitle }}</p>
        </div>

        <ol class="timeline-list">
          <li
            v-for="(item, idx) in content.qualifications.timeline"
            :key="item.title"
            class="timeline-item"
            :class="{ 'is-current': idx === content.qualifications.timeline.length - 1 }"
          >
            <div class="card-top-row">
              <span class="timeline-period tabular-nums">{{ item.period }}</span>
              <span class="timeline-status">{{ item.status }}</span>
            </div>
            <h3 class="timeline-title">{{ item.title }}</h3>
            <p class="timeline-org">{{ item.organization }}</p>
            <p class="timeline-detail">{{ item.detail }}</p>
            <div v-if="item.highlight" style="margin-top: auto; padding-top: 0.35rem">
              <span class="badge-pill badge-pill-accent">{{ item.highlight }}</span>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
