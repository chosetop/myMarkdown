export const useImagePreview = () => {
  const isPreviewOpen = useState<boolean>('preview-open', () => false)
  const previewImageSrc = useState<string>('preview-src', () => '')

  const openPreview = (src: string) => {
    previewImageSrc.value = src
    isPreviewOpen.value = true
    // 禁止背景滚动
    if (import.meta.client) {
      document.body.style.overflow = 'hidden'
    }
  }

  const closePreview = () => {
    isPreviewOpen.value = false
    previewImageSrc.value = ''
    // 恢复背景滚动
    if (import.meta.client) {
      document.body.style.overflow = ''
    }
  }

  return {
    isPreviewOpen,
    previewImageSrc,
    openPreview,
    closePreview
  }
}
