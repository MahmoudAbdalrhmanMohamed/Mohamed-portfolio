<script setup lang="ts">
const props = defineProps<{
  src: string
  alt: string
}>()
</script>

<template>
  <span class="dossier-portrait-frame">
    <ResuxImg
      :src="props.src"
      :alt="props.alt"
      :width="280"
      :height="373"
      :widths="[140, 210, 280]"
      sizes="(max-width: 420px) 60px, 70px"
      fit="cover"
      :quality="88"
      :priority="true"
      preload
      loading="eager"
      decoding="async"
      fetchpriority="high"
      class="dossier-portrait-img"
    />
  </span>
</template>
