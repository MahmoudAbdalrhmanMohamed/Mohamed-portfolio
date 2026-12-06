<script setup lang="ts">
import type { RouteKey } from '../data/profile'
import { SITE_URL, buildPageHead } from '../shared/seo'
import {
  PORTFOLIO_ROUTE_KEY,
  getProfileContent,
  normalizePortfolioLocale
} from '../composables/usePortfolioI18n'

const { locale, localePath } = useI18n()
const activeRouteKey = useGlobalState<RouteKey>(PORTFOLIO_ROUTE_KEY, () => 'about')
activeRouteKey.value = 'about'

const currentLocale = computed(() => normalizePortfolioLocale(locale.value))
const content = computed(() => getProfileContent(currentLocale.value))
const config = useRuntimeConfig()
const siteUrl = (config?.public?.siteUrl as string) || SITE_URL

useHead(buildPageHead(content.value, 'about', siteUrl))
</script>

<template>
  <div>
    <PageBanner
      route-key="about"
      :kicker="content.aboutPage.kicker"
      :title="content.aboutPage.title"
      :subtitle="content.aboutPage.subtitle"
    />

    <section class="section">
      <div class="container about-split">
        <div class="surface-card" data-reveal="visible">
          <div class="kicker">
            <UiIcon name="book-open" size="15" />
            <span>{{ content.aboutPage.narrativeTitle }}</span>
          </div>
          <div class="narrative-stack">
            <p v-for="paragraph in content.aboutPage.narrativeParagraphs" :key="paragraph">
              {{ paragraph }}
            </p>
          </div>

          <div class="honesty-callout">
            <strong>{{ content.aboutPage.positioningTitle }}</strong>
            <p class="card-body aeo-summary">{{ content.aboutPage.positioningNote }}</p>
          </div>

          <div>
            <h2 class="dossier-label" style="margin-bottom: 0.65rem">
              {{ content.aboutPage.targetRolesTitle }}
            </h2>
            <ul class="chip-list">
              <li v-for="role in content.targetRoles" :key="role" class="skill-chip">
                {{ role }}
              </li>
            </ul>
          </div>
        </div>

        <aside class="dossier-card" data-reveal="visible">
          <div class="dossier-head ink-surface">
            <div class="dossier-id">
              <span class="dossier-portrait-frame">
                <img
                  :src="content.portraitUrl"
                  :alt="content.portraitAlt"
                  width="600"
                  height="800"
                  loading="eager"
                  decoding="async"
                  fetchpriority="high"
                  class="dossier-portrait-img"
                >
              </span>
              <div>
                <div class="dossier-eyebrow">{{ content.aboutPage.readinessChecksTitle }}</div>
                <h2 class="dossier-title">{{ content.name }}</h2>
                <p class="dossier-subtitle">{{ content.role }}</p>
              </div>
            </div>
          </div>

          <div class="dossier-body">
            <ul class="dossier-list">
              <li
                v-for="item in content.aboutPage.readinessChecks"
                :key="item.label"
                class="dossier-row"
              >
                <span class="dossier-label">{{ item.label }}</span>
                <span class="dossier-value is-accent">{{ item.value }}</span>
              </li>
            </ul>

            <div style="margin-top: 1.25rem; display: flex; flex-wrap: wrap; gap: 0.65rem">
              <ResuxLink
                :to="localePath('/qualifications')"
                :view-transition="true"
                class="btn btn-secondary btn-sm"
              >
                <span>{{ content.nav.qualifications }}</span>
              </ResuxLink>
              <ResuxLink
                :to="localePath('/contact')"
                :view-transition="true"
                class="btn btn-primary btn-sm"
              >
                <span>{{ content.nav.contact }}</span>
              </ResuxLink>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <ValuePillarsSection />
    <AeoFaqSection route-faq-key="about" :surface-alt="true" />
    <ContactHub :show-composer="false" :surface-alt="false" />
  </div>
</template>
