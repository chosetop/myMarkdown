<template>
  <div class="article-list">
    <div v-for="article in docs" :key="article._path" class="article-card-wrapper">
      <NuxtLink :to="article._path" class="article-card">
        <div class="card-content">
          <div class="card-meta">
            <span class="date" v-if="article.date">{{ formatDate(article.date) }}</span>
            <span class="read-more">Read Article →</span>
          </div>
          <h3 class="card-title">{{ article.title }}</h3>
          <p class="card-desc">{{ article.description }}</p>
        </div>
        <div class="card-bg-decoration"></div>
      </NuxtLink>
    </div>

    <div v-if="docs?.length === 0" class="empty-state">
      <span class="icon">📭</span>
      <p>暂无文档</p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  docs: any
}>()

const formatDate = (date: string | Date) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>

<style scoped>
.article-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

@media (max-width: 640px) {
  .article-list {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}

.article-card {
  display: block;
  background: var(--bg-color);
  border: 1px solid var(--border-light);
  border-radius: 12px;
  padding: 1.5rem;
  height: 100%;
  position: relative;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  text-decoration: none;
  box-shadow: var(--shadow-sm);
}

.article-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--border-hover);
}

.card-content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.card-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 0.8rem;
  color: var(--text-tertiary);
  font-family: var(--font-mono);
}

.read-more {
  color: var(--primary-color);
  opacity: 0;
  transform: translateX(-10px);
  transition: all 0.3s ease;
  font-weight: 600;
}

.article-card:hover .read-more {
  opacity: 1;
  transform: translateX(0);
}

.card-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 0.75rem 0;
  line-height: 1.4;
  font-family: var(--font-serif);
}

.card-desc {
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
  flex-grow: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 装饰性背景 */
.card-bg-decoration {
  position: absolute;
  top: 0;
  right: 0;
  width: 100px;
  height: 100px;
  background: radial-gradient(circle at top right, var(--primary-soft), transparent 70%);
  opacity: 0;
  transition: opacity 0.4s ease;
  z-index: 1;
}

.article-card:hover .card-bg-decoration {
  opacity: 0.4;
}

.empty-state {
  grid-column: 1 / -1;
  text-align: center;
  padding: 4rem;
  color: var(--text-tertiary);
  background: var(--bg-secondary);
  border-radius: 12px;
  border: 2px dashed var(--border-light);
}

.empty-state .icon {
  font-size: 2rem;
  margin-bottom: 1rem;
  display: block;
}
</style>
