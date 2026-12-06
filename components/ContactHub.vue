<script setup lang="ts">
import {
  PORTFOLIO_TOAST_KEY,
  copyTextWithToast,
  getProfileContent,
  normalizePortfolioLocale
} from '../composables/usePortfolioI18n'

const props = defineProps<{
  showComposer?: boolean
  surfaceAlt?: boolean
  hideHeading?: boolean
}>()

const { locale } = useI18n()
const toastMessage = useGlobalState<string>(PORTFOLIO_TOAST_KEY, () => '')
const currentLocale = computed(() => normalizePortfolioLocale(locale.value))
const content = computed(() => getProfileContent(currentLocale.value))

const validationError = ref<string>('')

function readInputValue(elementId: string): string {
  const el = document.getElementById(elementId) as
    | HTMLInputElement
    | HTMLTextAreaElement
    | HTMLSelectElement
    | null
  return typeof el?.value === 'string' ? el.value : ''
}

function getSelectedRoleLabel(): string {
  const rawIdx = Number.parseInt(readInputValue('inquiry-role'), 10)
  if (!Number.isNaN(rawIdx) && content.value.targetRoles[rawIdx]) {
    return content.value.targetRoles[rawIdx]
  }
  return content.value.role
}

async function copyPhoneChannel() {
  await copyTextWithToast(
    content.value.phoneDisplay,
    `${content.value.hero.copiedLabel}: ${content.value.phoneDisplay}`,
    toastMessage
  )
}

async function copyEmailChannel() {
  await copyTextWithToast(
    content.value.email,
    `${content.value.hero.copiedLabel}: ${content.value.email}`,
    toastMessage
  )
}

function buildComposedMessage(roleLabel: string): string {
  const typed = readInputValue('inquiry-message').trim()
  const baseBody = typed || content.value.contact.composerDefaultMessage
  const company = readInputValue('inquiry-company').trim()
  if (currentLocale.value === 'ar') {
    const companyLine = company ? `\nالشركة / الفريق: ${company}` : ''
    return `الموضوع: ${roleLabel}${companyLine}\n\n${baseBody}`
  }
  const companyLine = company ? `\nCompany / Team: ${company}` : ''
  return `Role: ${roleLabel}${companyLine}\n\n${baseBody}`
}

function launchWhatsApp() {
  const roleLabel = getSelectedRoleLabel()
  const body = buildComposedMessage(roleLabel)
  if (!body.trim()) {
    validationError.value = content.value.contact.composerValidationError
    return
  }
  validationError.value = ''
  const url = `${content.value.whatsappHref}?text=${globalThis.encodeURIComponent(body)}`
  globalThis.open(url, '_blank', 'noopener,noreferrer')
}

function launchEmail() {
  const roleLabel = getSelectedRoleLabel()
  const body = buildComposedMessage(roleLabel)
  if (!body.trim()) {
    validationError.value = content.value.contact.composerValidationError
    return
  }
  validationError.value = ''
  const subject =
    currentLocale.value === 'ar'
      ? `استفسار توظيف: ${roleLabel}`
      : `Hiring Inquiry: ${roleLabel}`
  const mailtoUrl = `mailto:${content.value.email}?subject=${globalThis.encodeURIComponent(subject)}&body=${globalThis.encodeURIComponent(body)}`
  globalThis.location.href = mailtoUrl
}
</script>

<template>
  <section id="contact" class="section" :class="{ 'section-surface': props.surfaceAlt }">
    <div class="container">
      <div v-if="!props.hideHeading" class="section-head" data-reveal="visible">
        <span class="kicker">
          <UiIcon name="mail" size="15" />
          <span>{{ content.contact.kicker }}</span>
        </span>
        <h2 class="section-h2">{{ content.contact.title }}</h2>
        <p class="section-lead">{{ content.contact.subtitle }}</p>
      </div>

      <div class="contact-layout">
        <div class="contact-channels" data-reveal="visible">
          <div class="channel-card">
            <div class="channel-meta">
              <span class="icon-badge">
                <UiIcon name="phone" size="18" />
              </span>
              <div style="min-width: 0">
                <div class="channel-label">{{ content.contact.callLabel }}</div>
                <div class="channel-value" dir="ltr">{{ content.phoneDisplay }}</div>
              </div>
            </div>
            <div class="channel-actions">
              <button
                type="button"
                class="btn btn-secondary btn-sm"
                :aria-label="content.hero.copyPhoneLabel"
                @click="copyPhoneChannel"
              >
                <UiIcon name="copy" size="14" />
                <span>{{ content.contact.copyAction }}</span>
              </button>
              <a :href="content.phoneHref" class="btn btn-primary btn-sm">
                <UiIcon name="phone" size="14" />
                <span>{{ content.contact.openAction }}</span>
              </a>
            </div>
          </div>

          <div class="channel-card">
            <div class="channel-meta">
              <span class="icon-badge">
                <UiIcon name="message-circle" size="18" />
              </span>
              <div style="min-width: 0">
                <div class="channel-label">{{ content.contact.whatsappLabel }}</div>
                <div class="channel-value" dir="ltr">{{ content.phoneDisplay }}</div>
              </div>
            </div>
            <div class="channel-actions">
              <a
                :href="content.whatsappHref"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary btn-sm"
              >
                <UiIcon name="arrow-up-right" size="14" />
                <span>{{ content.contact.openAction }}</span>
              </a>
            </div>
          </div>

          <div class="channel-card">
            <div class="channel-meta">
              <span class="icon-badge">
                <UiIcon name="mail" size="18" />
              </span>
              <div style="min-width: 0">
                <div class="channel-label">{{ content.contact.emailLabel }}</div>
                <div class="channel-value" dir="ltr">{{ content.email }}</div>
              </div>
            </div>
            <div class="channel-actions">
              <button
                type="button"
                class="btn btn-secondary btn-sm"
                :aria-label="content.hero.copyEmailLabel"
                @click="copyEmailChannel"
              >
                <UiIcon name="copy" size="14" />
                <span>{{ content.contact.copyAction }}</span>
              </button>
              <a :href="`mailto:${content.email}`" class="btn btn-primary btn-sm">
                <UiIcon name="arrow-up-right" size="14" />
                <span>{{ content.contact.openAction }}</span>
              </a>
            </div>
          </div>

          <div class="channel-card">
            <div class="channel-meta">
              <span class="icon-badge icon-badge-brass">
                <UiIcon name="map-pin" size="18" />
              </span>
              <div style="min-width: 0">
                <div class="channel-label">{{ content.contact.locationLabel }}</div>
                <div class="channel-value">{{ content.workAreas }}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="surface-card" data-reveal="visible">
          <div>
            <h3 class="card-title">{{ content.contact.cvDownloadsTitle }}</h3>
            <p class="card-body" style="margin-top: 0.3rem">
              {{ content.contact.cvDownloadsSubtitle }}
            </p>
          </div>

          <div class="cv-download-grid">
            <a
              v-for="cv in content.contact.cvItems"
              :key="cv.href"
              :href="cv.href"
              download
              class="cv-tile"
              :class="{ 'is-recommended': cv.recommended }"
            >
              <div>
                <div class="cv-tile-title">{{ cv.title }}</div>
                <div class="cv-tile-format">{{ cv.format }}</div>
              </div>
              <span class="cv-lang-badge">{{ cv.langBadge }}</span>
            </a>
          </div>

          <div v-if="props.showComposer" style="margin-top: 0.75rem; padding-top: 1.25rem; border-top: 1px solid var(--border)">
            <h3 class="card-title">{{ content.contact.composerTitle }}</h3>
            <p class="card-body" style="margin-top: 0.25rem; margin-bottom: 1rem">
              {{ content.contact.composerSubtitle }}
            </p>

            <form class="composer-form" @submit.prevent="launchWhatsApp">
              <div v-if="validationError" class="form-alert-error" role="alert">
                {{ validationError }}
              </div>

              <div class="form-field">
                <label for="inquiry-role" class="form-label">
                  {{ content.contact.composerRoleLabel }}
                </label>
                <select id="inquiry-role" name="role" class="form-control">
                  <option
                    v-for="(roleOption, idx) in content.targetRoles"
                    :key="roleOption"
                    :value="idx"
                  >
                    {{ roleOption }}
                  </option>
                </select>
              </div>

              <div class="form-field">
                <label for="inquiry-company" class="form-label">
                  {{ content.contact.composerCompanyLabel }}
                </label>
                <input
                  id="inquiry-company"
                  name="company"
                  type="text"
                  autocomplete="organization"
                  :placeholder="content.contact.composerCompanyPlaceholder"
                  class="form-control"
                >
              </div>

              <div class="form-field">
                <label for="inquiry-message" class="form-label">
                  {{ content.contact.composerMessageLabel }}
                </label>
                <textarea
                  id="inquiry-message"
                  name="message"
                  :placeholder="content.contact.composerMessagePlaceholder"
                  class="form-control"
                />
              </div>

              <div class="composer-actions">
                <button type="submit" class="btn btn-primary">
                  <UiIcon name="message-circle" size="16" />
                  <span>{{ content.contact.composerSendWhatsApp }}</span>
                </button>
                <button type="button" class="btn btn-secondary" @click="launchEmail">
                  <UiIcon name="mail" size="16" />
                  <span>{{ content.contact.composerSendEmail }}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
