<script setup lang="ts">
const props = defineProps<{
  navigation: any[]
}>()

const route = useRoute()

// State to track expanded items
const expandedItems = ref<Set<string>>(new Set())

// Initialize expanded state based on current route
const initExpandedState = () => {
  // Find which item in navigation contains the current path
  // This is a simple check, recursive might be needed for deeper nesting
  props.navigation.forEach(item => {
    if (route.path.startsWith(item._path)) {
      expandedItems.value.add(item._path)
    }
  })
}

// Toggle function
const toggleExpand = (path: string, event: Event) => {
  // Prevent navigation if clicking the toggle arrow
  if (expandedItems.value.has(path)) {
    expandedItems.value.delete(path)
  } else {
    expandedItems.value.add(path)
  }
}

// Watch route changes to auto-expand
watch(() => route.path, () => {
  initExpandedState()
}, { immediate: true })
</script>

<template>
  <ul class="nav-list">
    <li v-for="item in navigation" :key="item._path">
      <div class="nav-item-row">
        <NuxtLink :to="item._path" class="nav-link" active-class="active">
          {{ item.title }}
        </NuxtLink>
        <button v-if="item.children?.length" class="toggle-btn" :class="{ rotated: expandedItems.has(item._path) }"
          @click.prevent="toggleExpand(item._path, $event)">
          <span class="arrow">›</span>
        </button>
      </div>

      <div v-if="item.children && expandedItems.has(item._path)" class="sub-nav-wrapper">
        <AppNavigation :navigation="item.children" />
      </div>
    </li>
  </ul>
</template>

<style scoped>
.nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-item-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-link {
  display: block;
  padding: 0.5rem 0.75rem;
  color: var(--text-secondary);
  text-decoration: none;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.2s ease;
  border-left: 2px solid transparent;
  flex: 1;
}

.nav-link:hover {
  background-color: var(--primary-fade);
  color: var(--primary-color);
}

.nav-link.active {
  background-color: var(--primary-fade);
  color: var(--primary-color);
  font-weight: 600;
  border-left-color: var(--primary-color);
}

.toggle-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  color: var(--text-tertiary);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
}

.toggle-btn:hover {
  color: var(--primary-color);
}

.arrow {
  font-size: 1.2rem;
  line-height: 1;
  display: inline-block;
}

.rotated .arrow {
  transform: rotate(90deg);
}

.sub-nav-wrapper {
  padding-left: 1rem;
  margin-top: 0.25rem;
  margin-bottom: 0.25rem;
  position: relative;
}

.sub-nav-wrapper::before {
  content: '';
  position: absolute;
  left: 0.75rem;
  top: 0;
  bottom: 0;
  width: 1px;
  background-color: var(--border-light);
}
</style>
