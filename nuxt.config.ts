// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/content'],
  
  content: {
    // 配置代码高亮
    highlight: {
      theme: {
        default: 'github-light',
        dark: 'github-dark'
      },
      preload: ['javascript', 'typescript', 'vue', 'bash', 'json', 'yaml', 'markdown', 'html', 'css']
    },
    // 配置 Markdown 解析
    markdown: {
      toc: {
        depth: 3,
        searchDepth: 3
      }
    }
  },

  css: ['~/assets/css/main.css'],

  devtools: { enabled: true },
  compatibilityDate: '2024-07-04'
})
