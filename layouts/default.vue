<template>
    <div class="app-layout">
        <ImagePreviewModal />
        <!-- Header -->
        <header class="app-header">
            <div class="header-inner">
                <button class="menu-toggle" @click="toggleSidebar" aria-label="Toggle Menu">
                    <span class="hamburger"></span>
                </button>

                <NuxtLink to="/" class="logo">
                    <span class="logo-icon">✦</span>
                    <span class="logo-text">Docs</span>
                </NuxtLink>

                <nav class="header-nav">
                    <NuxtLink to="/" class="nav-link">Home</NuxtLink>
                    <a href="https://github.com/chosetop" target="_blank" class="nav-link icon-only" title="GitHub">
                        <span class="github-icon">GitHub</span>
                    </a>
                </nav>
            </div>
        </header>

        <div class="app-body">
            <!-- Sidebar -->
            <AppSidebar :class="{ open: isSidebarOpen }" />

            <!-- Overlay -->
            <div class="sidebar-overlay" v-if="isSidebarOpen" @click="closeSidebar"></div>

            <!-- Main Content -->
            <main class="app-main">
                <slot />

                <footer class="app-footer">
                    <div class="footer-divider"></div>
                    <p>Designed & Built with Nuxt 3</p>
                    <p class="copyright">&copy; {{ new Date().getFullYear() }} My Documentation Site</p>
                </footer>
            </main>
        </div>
    </div>
</template>

<script setup lang="ts">
const isSidebarOpen = ref(false)
const route = useRoute()

const toggleSidebar = () => {
    isSidebarOpen.value = !isSidebarOpen.value
}

const closeSidebar = () => {
    isSidebarOpen.value = false
}

watch(() => route.path, () => {
    closeSidebar()
})
</script>

<style scoped>
.app-layout {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background-color: var(--bg-color);
}

.app-header {
    height: 64px;
    border-bottom: 1px solid var(--border-light);
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(12px);
    position: sticky;
    top: 0;
    z-index: 50;
    transition: background-color 0.3s ease, border-color 0.3s ease;
}

@media (prefers-color-scheme: dark) {
    .app-header {
        background: rgba(15, 14, 20, 0.8);
        /* 适配暗黑模式背景，基于 #0f0e14 */
    }
}

.header-inner {
    max-width: 1400px;
    margin: 0 auto;
    height: 100%;
    display: flex;
    align-items: center;
    padding: 0 1.5rem;
}

.logo {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
    color: var(--text-primary);
    font-weight: 800;
    font-size: 1.25rem;
    letter-spacing: -0.02em;
}

.logo-icon {
    color: var(--primary-color);
    font-size: 1.5rem;
}

.header-nav {
    margin-left: auto;
    display: flex;
    gap: 1.5rem;
    align-items: center;
}

.nav-link {
    color: var(--text-secondary);
    font-weight: 500;
    font-size: 0.95rem;
    transition: color 0.2s;
}

.nav-link:hover {
    color: var(--primary-color);
}

.app-body {
    display: flex;
    flex: 1;
    max-width: 1400px;
    margin: 0 auto;
    width: 100%;
}

.app-main {
    flex: 1;
    min-width: 0;
    padding: 3rem;
    display: flex;
    flex-direction: column;
}

.app-footer {
    margin-top: auto;
    padding-top: 4rem;
    padding-bottom: 2rem;
    text-align: center;
    color: var(--text-tertiary);
    font-size: 0.85rem;
}

.footer-divider {
    width: 40px;
    height: 2px;
    background: var(--border-light);
    margin: 0 auto 1.5rem auto;
}

.menu-toggle {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.5rem;
    margin-right: 0.5rem;
    color: var(--text-primary);
}

.hamburger {
    display: block;
    width: 20px;
    height: 2px;
    background: currentColor;
    position: relative;
}

.hamburger::before,
.hamburger::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background: inherit;
    left: 0;
}

.hamburger::before {
    top: -6px;
}

.hamburger::after {
    bottom: -6px;
}

.sidebar-overlay {
    display: none;
    position: fixed;
    top: 64px;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.2);
    backdrop-filter: blur(2px);
    z-index: 40;
}

@media (max-width: 768px) {
    .menu-toggle {
        display: block;
    }

    .app-main {
        padding: 1.5rem;
    }

    .sidebar-overlay {
        display: block;
    }
}
</style>
