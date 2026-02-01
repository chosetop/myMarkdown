<template>
  <img
    :src="refinedSrc"
    :alt="alt"
    :width="width"
    :height="height"
    class="prose-img"
    loading="lazy"
    @click="openPreview(refinedSrc)"
  />
</template>

<script setup lang="ts">
import { withBase } from 'ufo'
import { useRuntimeConfig, computed } from '#imports'
import { useImagePreview } from '~/composables/useImagePreview'

const props = defineProps({
  src: {
    type: String,
    default: ''
  },
  alt: {
    type: String,
    default: ''
  },
  width: {
    type: [String, Number],
    default: undefined
  },
  height: {
    type: [String, Number],
    default: undefined
  }
})

const { openPreview } = useImagePreview()

const refinedSrc = computed(() => {
  if (props.src?.startsWith('/') && !props.src.startsWith('//')) {
    const _base = useRuntimeConfig().app.baseURL
    return withBase(props.src, _base)
  }
  return props.src
})
</script>

<style scoped>
.prose-img {
  cursor: zoom-in;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.prose-img:hover {
  transform: scale(1.01);
  box-shadow: var(--shadow-lg);
}
</style>
