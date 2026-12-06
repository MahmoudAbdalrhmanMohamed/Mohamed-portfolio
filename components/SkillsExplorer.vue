<script setup lang="ts">
import type { SkillGroup } from '../data/profile'
import {
  getProfileContent,
  normalizePortfolioLocale
} from '../composables/usePortfolioI18n'

type FilterId = 'all' | SkillGroup['id']

const props = defineProps<{
  showWorkflows?: boolean
  showLinkToPage?: boolean
  hideHeading?: boolean
}>()

const { locale, localePath } = useI18n()
const currentLocale = computed(() => normalizePortfolioLocale(locale.value))
const content = computed(() => getProfileContent(currentLocale.value))
const activeFilter = ref<FilterId>('all')

const visibleGroups = computed(() => {
  if (activeFilter.value === 'all') {
    return content.value.skills.groups
  }
  return content.value.skills.groups.filter((g) => g.id === activeFilter.value)
})

function setFilter(next: FilterId) {
  activeFilter.value = next
}
</script>

<template>
  <section id="skills" class="section">
    <div class="container">
      <div v-if="!props.hideHeading" class="section-head-row" data-reveal="visible">
        <div class="section-head">
          <span class="kicker">
            <UiIcon name="sliders" size="15" />
            <span>{{ content.skills.kicker }}</span>
          </span>
          <h2 class="section-h2">{{ content.skills.title }}</h2>
          <p class="section-lead">{{ content.skills.subtitle }}</p>
        </div>

        <ResuxLink
          v-if="props.showLinkToPage"
          :to="localePath('/skills')"
          :view-transition="true"
          class="btn btn-secondary btn-sm"
        >
          <span>{{ content.nav.skills }}</span>
          <UiIcon :name="content.dir === 'rtl' ? 'arrow-left' : 'arrow-right'" size="15" />
        </ResuxLink>
      </div>

      <div
        class="filter-bar"
        role="tablist"
        :aria-label="content.skills.title"
      >
        <button
          type="button"
          role="tab"
          :aria-selected="activeFilter === 'all' ? 'true' : 'false'"
          class="filter-tab"
          :class="{ 'is-active': activeFilter === 'all' }"
          @click="setFilter('all')"
        >
          {{ content.skills.filterAll }}
        </button>
        <button
          v-for="group in content.skills.groups"
          :key="group.id"
          type="button"
          role="tab"
          :aria-selected="activeFilter === group.id ? 'true' : 'false'"
          class="filter-tab"
          :class="{ 'is-active': activeFilter === group.id }"
          @click="setFilter(group.id)"
        >
          {{ group.title }}
        </button>
      </div>

      <div class="grid-2">
        <article
          v-for="group in visibleGroups"
          :key="group.id"
          class="surface-card"
        >
          <div class="card-top-row">
            <div style="display: flex; align-items: center; gap: 0.75rem">
              <span class="icon-badge">
                <UiIcon :key="`skill-group-icon-${group.id}`" :name="group.icon" size="19" />
              </span>
              <div>
                <h3 class="card-title">{{ group.title }}</h3>
                <p class="card-meta" style="font-weight: 500">{{ group.subtitle }}</p>
              </div>
            </div>
            <span class="badge-pill tabular-nums">{{ group.items.length }}</span>
          </div>

          <ul class="chip-list">
            <li v-for="item in group.items" :key="item" class="skill-chip">
              {{ item }}
            </li>
          </ul>
        </article>
      </div>

      <div class="lang-banner ink-surface" data-reveal="visible">
        <div>
          <span class="kicker" style="color: var(--brass-bright)">
            <UiIcon name="globe" size="15" />
            <span>{{ content.skills.languagesTitle }}</span>
          </span>
          <p class="section-lead" style="color: var(--text-on-ink-muted); margin-top: 0.35rem; font-size: 0.92rem">
            {{ content.skills.languagesSubtitle }}
          </p>
        </div>

        <div class="lang-cards">
          <div
            v-for="language in content.skills.languages"
            :key="language.name"
            class="lang-card"
          >
            <div class="lang-card-head">
              <span class="lang-name">{{ language.name }}</span>
              <span class="lang-level">{{ language.level }}</span>
            </div>
            <p class="lang-note">{{ language.note }}</p>
          </div>
        </div>
      </div>

      <div v-if="props.showWorkflows" style="margin-top: clamp(2.5rem, 5vw, 4rem)">
        <div class="section-head" data-reveal="visible">
          <span class="kicker">
            <UiIcon name="briefcase" size="15" />
            <span>{{ content.skills.workflowsKicker }}</span>
          </span>
          <h2 class="section-h2">{{ content.skills.workflowsTitle }}</h2>
          <p class="section-lead">{{ content.skills.workflowsSubtitle }}</p>
        </div>

        <div class="grid-2">
          <article
            v-for="flow in content.skills.workflows"
            :key="flow.id"
            class="surface-card"
            data-reveal="visible"
          >
            <div class="card-top-row">
              <span class="icon-badge">
                <UiIcon :key="`workflow-icon-${flow.id}`" :name="flow.icon" size="19" />
              </span>
              <span class="badge-pill badge-pill-accent">{{ flow.tag }}</span>
            </div>
            <h3 class="card-title">{{ flow.title }}</h3>
            <p class="card-meta">{{ flow.foundation }}</p>
            <p class="card-body">{{ flow.description }}</p>
            <ul class="check-list">
              <li v-for="deliv in flow.deliverables" :key="deliv">
                <UiIcon :key="`deliv-${deliv}`" name="check" size="16" />
                <span>{{ deliv }}</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
