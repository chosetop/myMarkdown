<template>
  <Transition name="preview-fade">
    <div v-if="isPreviewOpen" class="image-preview-overlay" @click="closePreview">
      <button class="close-btn" @click.stop="closePreview" aria-label="Close Preview">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
      
      <div class="image-wrapper" @click.stop>
        <img :src="previewImageSrc" alt="Preview" class="preview-image" />
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const { isPreviewOpen, previewImageSrc, closePreview } = useImagePreview()

// 监听 ESC 键关闭
onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isPreviewOpen.value) {
    closePreview()
  }
}
</script>

<style scoped>
.image-preview-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(10, 10, 12, 0.9);
  backdrop-filter: blur(16px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: zoom-out;
}

.close-btn {
  position: absolute;
  top: 2rem;
  right: 2rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10000;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: rotate(90deg);
  color: #fff;
}

.image-wrapper {
  max-width: 90vw;
  max-height: 90vh;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: default;
}

.preview-image {
  max-width: 100%;
  max-height: 90vh;
  object-fit: contain;
  border-radius: 4px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  user-select: none;
}

/* Transitions */
.preview-fade-enter-active,
.preview-fade-leave-active {
  transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.preview-fade-enter-from,
.preview-fade-leave-to {
  opacity: 0;
}

.preview-fade-enter-active .preview-image {
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.preview-fade-leave-active .preview-image {
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.preview-fade-enter-from .preview-image {
  transform: scale(0.92) translateY(10px);
}

.preview-fade-leave-to .preview-image {
  transform: scale(0.96);
}
</style>
