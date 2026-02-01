<template>
  <div class="home-page">
    <div class="hero-section">
      <h1 class="hero-title">Documentation</h1>
      <p class="hero-subtitle">Explore guides, references, and technical notes.</p>
    </div>

    <div v-if="pending" class="loading-state">
      <div class="spinner"></div>
    </div>
    <div v-else-if="error" class="error-state">
      {{ error.message }}
    </div>
    <DocumentList v-else :docs="books" />
  </div>
</template>

<script setup lang="ts">
// Fetch navigation for root directly to get the books list
const { data: navigation, pending, error } = await useAsyncData('home-navigation', () =>
  fetchContentNavigation()
)

const books = computed(() => {
  if (!navigation.value) return []

  // Return all top-level items (folders) as books
  // We might want to exclude 'index' if there is a root index.md
  return navigation.value.filter((item: any) => item._path !== '/')
})

useHead({
  title: 'Home - Documentation',
  meta: [
    { name: 'description', content: 'Personal Markdown Documentation Site' }
  ]
})
</script>

<style scoped>
.home-page {
  max-width: 1000px;
  margin: 0 auto;
}

.hero-section {
  text-align: center;
  padding: 4rem 0 5rem 0;
}

.hero-title {
  font-family: var(--font-serif);
  font-size: 3.5rem;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0 0 1rem 0;
  letter-spacing: -0.03em;
  background: linear-gradient(135deg, var(--text-primary) 0%, var(--primary-color) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto;
}

.loading-state {
  display: flex;
  justify-content: center;
  padding: 4rem;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--border-light);
  border-top-color: var(--primary-color);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
    padding: 0 1rem;
  }

  .hero-section {
    padding: 2rem 0 2rem 0;
  }
}
</style>
