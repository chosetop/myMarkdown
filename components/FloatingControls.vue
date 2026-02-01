<template>
  <div class="floating-controls">
    <button v-if="toc?.links?.length" class="control-btn" @click="toggleToc" title="目录">
      <span class="icon">📑</span>
    </button>

    <button class="control-btn" @click="scrollToTop" title="回到顶部">
      <span class="icon">↑</span>
    </button>

    <Transition name="scale-up">
      <div v-if="showToc && toc?.links?.length" class="toc-popup">
        <div class="toc-header">
          <h3>Table of Contents</h3>
          <button class="close-btn" @click="showToc = false">✕</button>
        </div>
        <nav class="toc-body">
          <ul>
            <li v-for="link in toc.links" :key="link.id">
              <a :href="`#${link.id}`" :class="{ active: activeId === link.id }"
                @click.prevent="handleTocClick(link.id)">{{ link.text }}</a>
              <ul v-if="link.children">
                <li v-for="child in link.children" :key="child.id">
                  <a :href="`#${child.id}`" :class="{ active: activeId === child.id }"
                    @click.prevent="handleTocClick(child.id)">{{ child.text }}</a>
                </li>
              </ul>
            </li>
          </ul>
        </nav>
      </div>
    </Transition>

    <!-- 移动端遮罩层，点击关闭 TOC -->
    <div v-if="showToc" class="toc-overlay" @click="showToc = false"></div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  toc?: any,
  activeId?: string
}>()

const showToc = ref(false)

const toggleToc = () => {
  showToc.value = !showToc.value
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const handleTocClick = (id: string) => {
  const el = document.getElementById(id)
  if (el) {
    window.scrollTo({
      top: el.offsetTop - 80,
      behavior: 'smooth'
    })
    showToc.value = false
    history.pushState(null, '', `#${id}`)
  }
}
</script>

<style scoped>
.floating-controls {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  z-index: 1000;
  /* 确保不影响文档流，fixed 已经做到了 */
}

.control-btn {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  border: 1px solid var(--border-light);
  background-color: var(--bg-color);
  color: var(--text-primary);
  box-shadow: var(--shadow-md);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  transition: all 0.2s cubic-bezier(0.25, 0.8, 0.25, 1);
  z-index: 1002;
  /* 确保在遮罩层之上 */
}

.control-btn:hover {
  transform: translateY(-2px);
  background-color: var(--primary-color);
  color: white;
  border-color: var(--primary-color);
  box-shadow: var(--shadow-lg);
}

.toc-popup {
  position: absolute;
  bottom: 60px;
  right: 0;
  width: 320px;
  max-height: 60vh;
  background: var(--bg-color);
  border: 1px solid var(--border-light);
  border-radius: 16px;
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transform-origin: bottom right;
  z-index: 1002;
  /* 确保在遮罩层之上 */
}

.toc-overlay {
  display: none;
}

/* 移动端适配 */
@media (max-width: 768px) {
  .floating-controls {
    bottom: 1.5rem;
    right: 1rem;
  }

  .toc-popup {
    position: fixed;
    top: auto;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    max-height: 70vh;
    border-radius: 16px 16px 0 0;
    border: none;
    border-top: 1px solid var(--border-light);
    transform-origin: bottom center;
    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
  }

  .toc-overlay {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(2px);
    z-index: 1001;
    /* 位于按钮之下，但在内容之上 */
  }
}

.scale-up-enter-active,
.scale-up-leave-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.scale-up-enter-from,
.scale-up-leave-to {
  opacity: 0;
  transform: scale(0.9) translateY(10px);
}

/* 移动端动画调整为滑入 */
@media (max-width: 768px) {

  .scale-up-enter-from,
  .scale-up-leave-to {
    opacity: 1;
    transform: translateY(100%);
  }
}

.toc-header {
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--border-light);
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--bg-secondary);
}

.toc-header h3 {
  margin: 0;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-secondary);
}

.close-btn {
  background: none;
  border: none;
  font-size: 1rem;
  cursor: pointer;
  color: var(--text-tertiary);
  padding: 4px;
  border-radius: 4px;
  transition: all 0.2s;
}

.close-btn:hover {
  background: rgba(0, 0, 0, 0.05);
  color: var(--text-primary);
}

.toc-body {
  overflow-y: auto;
  padding: 1rem 1.25rem;
  /* 移动端增加底部 padding，防止被安全区遮挡 */
  padding-bottom: calc(1rem + env(safe-area-inset-bottom));
}

.toc-body ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.toc-body li {
  margin-bottom: 0.25rem;
}

.toc-body a {
  text-decoration: none;
  color: var(--text-secondary);
  display: block;
  padding: 0.35rem 0.5rem;
  border-radius: 6px;
  font-size: 0.9rem;
  line-height: 1.4;
  transition: all 0.2s;
}

.toc-body a:hover {
  color: var(--primary-color);
  background: var(--primary-fade);
}

.toc-body a.active {
  color: var(--primary-color);
  background: var(--primary-fade);
  font-weight: 600;
}

.toc-body ul ul {
  padding-left: 0.75rem;
  margin-top: 0.1rem;
  border-left: 1px solid var(--border-light);
  margin-left: 0.5rem;
}
</style>
