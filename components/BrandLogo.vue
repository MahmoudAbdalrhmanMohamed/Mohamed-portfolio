<script setup lang="ts">
const props = defineProps<{
  loading?: 'eager' | 'lazy'
}>()
</script>

<template>
  <span class="brand-logo-frame" aria-hidden="true">
    <ResuxImg
      src="/images/mohamed-logo.jpg"
      alt=""
      :width="80"
      :height="80"
      :widths="[40, 80]"
      sizes="40px"
      fit="cover"
      :loading="props.loading ?? 'eager'"
      decoding="async"
      class="brand-logo-img"
    />
  </span>
</template>
