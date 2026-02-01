<script setup lang="ts">
const { data: navigation } = await useAsyncData('navigation', () => fetchContentNavigation())
</script>

<template>
  <aside class="sidebar">
    <nav class="sidebar-nav">
      <div class="nav-header">Documentation</div>
      <AppNavigation v-if="navigation" :navigation="navigation" />
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 280px;
  height: calc(100vh - 64px);
  position: sticky;
  top: 64px;
  overflow-y: auto;
  padding: 2rem 1.5rem;
  background-color: var(--bg-secondary);
  border-right: 1px solid var(--border-light);
  align-self: start;
  /* 确保 sticky 生效 */
}

.nav-header {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-tertiary);
  margin-bottom: 1.5rem;
  font-weight: 700;
  padding-left: 0.75rem;
}

@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    top: 64px;
    left: 0;
    bottom: 0;
    height: auto;
    width: 85%;
    max-width: 320px;
    transform: translateX(-100%);
    transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
    z-index: 50;
    background-color: var(--bg-color);
    box-shadow: var(--shadow-lg);
  }

  .sidebar.open {
    transform: translateX(0);
  }
}
</style>
