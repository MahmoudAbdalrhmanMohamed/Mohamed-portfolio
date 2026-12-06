<script setup lang="ts">
import {
  PORTFOLIO_TOAST_KEY,
  copyTextWithToast,
  getProfileContent,
  normalizePortfolioLocale
} from '../composables/usePortfolioI18n'

const { locale, localePath } = useI18n()
const toastMessage = useGlobalState<string>(PORTFOLIO_TOAST_KEY, () => '')
const currentLocale = computed(() => normalizePortfolioLocale(locale.value))
const content = computed(() => getProfileContent(currentLocale.value))

const cvHref = computed(() =>
  currentLocale.value === 'ar'
    ? '/cv/Mohamed_Abdelrahman_HR_CV_AR.pdf'
    : '/cv/Mohamed_Abdelrahman_HR_CV_EN.pdf'
)

async function copyPhone() {
  await copyTextWithToast(
    content.value.phoneDisplay,
    `${content.value.hero.copiedLabel}: ${content.value.phoneDisplay}`,
    toastMessage
  )
}

async function copyEmail() {
  await copyTextWithToast(
    content.value.email,
    `${content.value.hero.copiedLabel}: ${content.value.email}`,
    toastMessage
  )
}
</script>

<template>
  <section class="hero-section">
    <div class="container hero-grid">
      <div class="hero-copy">
        <div class="status-pill-row">
          <span class="availability-pill">
            <span class="pulse-dot" aria-hidden="true" />
            <span>{{ content.availability }}</span>
          </span>
          <span class="location-pill">
            <UiIcon name="map-pin" size="14" />
            <span>{{ content.workAreas }}</span>
          </span>
        </div>

        <div class="candidate-identity">
          <span class="candidate-name-tag">{{ content.name }}</span>
          <span class="candidate-role-tag">{{ content.role }}</span>
        </div>

        <h1 class="display-h1">{{ content.hero.headline }}</h1>

        <p class="hero-summary aeo-summary">{{ content.hero.summary }}</p>

        <div class="hero-cta-group">
          <a :href="cvHref" download class="btn btn-primary">
            <UiIcon name="download" size="17" />
            <span>{{ content.hero.primaryCta }}</span>
          </a>

          <ResuxLink
            :to="localePath('/contact')"
            :view-transition="true"
            class="btn btn-secondary"
          >
            <UiIcon name="mail" size="17" />
            <span>{{ content.hero.secondaryCta }}</span>
          </ResuxLink>

          <ResuxLink
            :to="localePath('/skills')"
            :view-transition="true"
            class="btn btn-ghost"
          >
            <span>{{ content.hero.exploreSkillsCta }}</span>
            <UiIcon :name="content.dir === 'rtl' ? 'arrow-left' : 'arrow-right'" size="16" />
          </ResuxLink>
        </div>

        <div class="hero-trust-strip">
          <span class="hero-trust-item">
            <UiIcon name="graduation-cap" size="16" />
            <span>{{ content.qualifications.degree }} · 2025</span>
          </span>
          <span class="hero-trust-item">
            <UiIcon name="shield-check" size="16" />
            <span>{{ content.qualifications.certTitle }}</span>
          </span>
          <span class="hero-trust-item">
            <UiIcon name="award" size="16" />
            <span>{{ content.militaryValue }}</span>
          </span>
        </div>
      </div>

      <aside class="dossier-card" :aria-label="content.hero.dossierLabel">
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
              <div class="dossier-eyebrow">{{ content.hero.dossierLabel }}</div>
              <h2 class="dossier-title">{{ content.hero.dossierTitle }}</h2>
              <p class="dossier-subtitle">{{ content.hero.dossierSubtitle }}</p>
            </div>
          </div>
          <UiIcon name="check-circle" size="20" />
        </div>

        <div class="dossier-body">
          <ul class="dossier-list">
            <li
              v-for="fact in content.hero.facts"
              :key="fact.label"
              class="dossier-row"
            >
              <span class="dossier-label">{{ fact.label }}</span>
              <span class="dossier-value" :class="{ 'is-accent': fact.accent }">
                {{ fact.value }}
              </span>
            </li>
          </ul>

          <div class="dossier-quick-bar">
            <button
              type="button"
              class="quick-copy-btn"
              :aria-label="content.hero.copyPhoneLabel"
              @click="copyPhone"
            >
              <span class="quick-copy-text" dir="ltr">{{ content.phoneDisplay }}</span>
              <UiIcon name="copy" size="15" />
            </button>
            <button
              type="button"
              class="quick-copy-btn"
              :aria-label="content.hero.copyEmailLabel"
              @click="copyEmail"
            >
              <span class="quick-copy-text" dir="ltr">{{ content.email }}</span>
              <UiIcon name="copy" size="15" />
            </button>
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>
