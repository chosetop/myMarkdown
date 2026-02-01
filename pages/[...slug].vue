<template>
    <main>
        <!-- 1. 文档模式 -->
        <div v-if="page" class="docs-layout">
            <!-- Article Content -->
            <article class="docs-content">
                <div class="prose">
                    <h1>{{ page.title }}</h1>
                    <div class="doc-meta" v-if="page.date">
                        <time>{{ formatDate(page.date) }}</time>
                    </div>

                    <ContentRenderer :value="page" />
                </div>

                <!-- Prev/Next Navigation -->
                <div class="docs-nav">
                    <NuxtLink v-if="prev" :to="prev._path" class="nav-item prev">
                        <span class="nav-label">← 上一篇</span>
                        <span class="nav-title">{{ prev.title }}</span>
                    </NuxtLink>
                    <span v-else></span>

                    <NuxtLink v-if="next" :to="next._path" class="nav-item next">
                        <span class="nav-label">下一篇 →</span>
                        <span class="nav-title">{{ next.title }}</span>
                    </NuxtLink>
                </div>

                <!-- 悬浮挂件 (TOC + BackToTop) -->
                <FloatingControls :toc="page.body?.toc" :active-id="activeHeading" />
            </article>

            <!-- Desktop TOC -->
            <aside class="docs-toc" v-if="page.body?.toc?.links?.length">
                <div class="toc-title">目录</div>
                <nav>
                    <ul>
                        <li v-for="link in page.body.toc.links" :key="link.id">
                            <a :href="`#${link.id}`" :class="{ active: activeHeading === link.id }"
                                @click.prevent="scrollToHeading(link.id)">{{ link.text }}</a>
                            <ul v-if="link.children">
                                <li v-for="child in link.children" :key="child.id" class="toc-depth-3">
                                    <a :href="`#${child.id}`" :class="{ active: activeHeading === child.id }"
                                        @click.prevent="scrollToHeading(child.id)">{{ child.text }}</a>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </nav>
            </aside>
        </div>

        <!-- 2. 目录列表模式 -->
        <div v-else-if="children?.length" class="directory-layout">
            <div class="prose" style="margin-bottom: 2rem;">
                <h1>{{ formatTitle(path) }}</h1>
                <p>当前目录下的文档列表：</p>
            </div>
            <DocumentList :docs="children" />
        </div>

        <!-- 3. 404 模式 -->
        <div v-else class="not-found">
            <div class="prose">
                <h1>404 - 文档未找到</h1>
                <p>抱歉，您访问的页面或目录不存在。</p>
                <NuxtLink to="/">返回首页</NuxtLink>
            </div>
        </div>
    </main>
</template>

<script setup lang="ts">
const route = useRoute()
const path = route.path.replace(/\/$/, '')

// 1. 尝试获取具体文档或目录结构
const { data: contentData } = await useAsyncData(`content-${path}`, async () => {
    // 同时查找该路径下的所有内容（包括自身如果是文件，或子项如果是目录）
    // 使用 find() 而不是 findOne() 以避免 404 错误
    const items = await queryContent(path).find()
    return items
})

const page = computed(() => {
    // 查找精确匹配 path 的项作为当前页面
    return contentData.value?.find(item => item._path === path) || null
})

const children = computed(() => {
    // 如果没有找到 page，或者 page 不是 partial，则尝试展示子项
    // 过滤掉当前 page 本身（如果存在）
    return contentData.value?.filter(item => item._path !== path && !item._partial)
        .sort((a, b) => {
             // 自定义排序: order -> title -> date
             if (a.order !== b.order) return (a.order || 999) - (b.order || 999)
             if (a.title && b.title) return a.title.localeCompare(b.title)
             return new Date(b.date).getTime() - new Date(a.date).getTime()
        }) || []
})

// 上下一篇（仅在文档模式下有效）
const { data: surround } = await useAsyncData(`surround-${path}`, () => {
    if (!page.value) return Promise.resolve([])

    // 获取父级路径，确保只在同级目录下查找上一篇/下一篇
    // 如果 path 是 /Clean-Code/ch1，父级是 /Clean-Code
    // 如果 path 是 /Clean-Code，父级是 / (根目录)
    let parentPath = path.substring(0, path.lastIndexOf('/'))
    
    // 如果父级为空，说明当前页在根目录下（例如 /some-doc），或者就是根目录（不可能，因为 index.vue 接管了 /）
    // 如果 parentPath 为空字符串，意味着父级是根目录
    if (parentPath === '') parentPath = '/'

    // 如果我们在根目录下的文档（例如 /README），我们可能不希望查找 surround，或者只查找同级文件
    // 这里保持查找同级文件

    return queryContent(parentPath)
        .where({ _partial: false }) // 排除 partial 文件
        .sort({ order: 1, title: 1, date: -1 }) // 保持排序一致
        .findSurround(path)
})

const prev = computed(() => surround.value?.[0])
const next = computed(() => surround.value?.[1])

// Helpers
const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
}

const formatTitle = (path: string) => {
    const parts = path.split('/')
    const name = parts[parts.length - 1]
    return name.charAt(0).toUpperCase() + name.slice(1)
}

// Scroll Logic (Only for doc mode)
const activeHeading = ref('')

const scrollToHeading = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
        window.scrollTo({
            top: el.offsetTop - 100,
            behavior: 'smooth'
        })
        activeHeading.value = id
        history.pushState(null, '', `#${id}`)
    }
}

onMounted(() => {
    if (page.value) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    activeHeading.value = entry.target.id
                }
            })
        }, { rootMargin: '-100px 0px -60% 0px' })
        document.querySelectorAll('h2, h3').forEach(h => observer.observe(h))
    }
})
</script>

<style scoped>
.doc-meta {
    color: #888;
    font-size: 0.9rem;
    margin-bottom: 2rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--border-color);
}

.docs-nav {
    margin-top: 4rem;
    display: flex;
    justify-content: space-between;
}

.nav-item {
    display: flex;
    flex-direction: column;
    text-decoration: none;
    padding: 1rem;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    max-width: 45%;
    transition: border-color 0.2s;
}

.nav-item:hover {
    border-color: var(--primary-color);
}

.nav-label {
    font-size: 0.8rem;
    color: #888;
    margin-bottom: 0.25rem;
}

.nav-title {
    font-weight: 600;
    color: var(--primary-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.next {
    text-align: right;
    margin-left: auto;
}

.docs-toc .active {
    color: var(--primary-color);
    font-weight: 600;
    border-left: 2px solid var(--primary-color);
    padding-left: 0.5rem;
    margin-left: -0.5rem;
}

.not-found {
    padding: 4rem 0;
    text-align: center;
}
</style>