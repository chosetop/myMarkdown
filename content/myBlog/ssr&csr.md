---
title: 'nuxt3中的渲染模式'
description: '介绍nuxt3中的几种渲染模式'
date: '2025-5-24'
---

## 服务端渲染
服务端渲染顾名思义，是指将渲染的任务交给服务器进行，在浏览器（客户端）向浏览器发出请求后，服务器将html与数据库中的数据结合并渲染之后返回给浏览器，浏览器便可以直接展示内容。
![在这里插入图片描述](https://mp-af7fce00-5123-404b-a663-efef7a2e5985.cdn.bspapp.com/blog/SSR/SSR.png)

> 图片来自b站水哥nuxt3

优点：

- 性能
首屏加载迅速，用户可以立即访问页面内容，不需要等待 JS 下载和执行，浏览器可以直接渲染。
- 搜索引擎优化
页面的全部 HTML 内容都展现给了浏览器，网络爬虫可以直接索引页面内容。
- 更好的分享体验
社交平台在爬取页面生成预览时，能获取 SSR 页面中的真实内容（如标题、描述、缩略图）。
- 更容易做页面预加载或状态还原
服务器可以在渲染时根据请求参数获取数据，并将数据渲染到页面中，提升整体用户体验。

缺点：
- 服务器压力大
每次请求都要在服务器上执行渲染逻辑，即使是局部的改变，也需要重新渲染整个页面，尤其是页面访问量大时，占用带宽高，对服务器性能要求高，可能导致响应慢甚至崩溃。
- 开发成本高
SSR 开发过程需要考虑 Node.js 端的执行环境，比如一些只在浏览器中才有的 API（如 window, document）在服务器端不存在。
需要特殊处理代码逻辑，使其既能在客户端运行，也能在服务端运行（同构 / isomorphic）。
- 热更新和调试较复杂
开发过程中 SSR 页面无法像 CSR 那样方便地进行模块热替换（HMR），开发体验相对差一些。

适用：

SSR（服务端渲染）适合那些对首屏加载速度快和SEO有明确要求的页面，如博客，新闻等。

## 客户端渲染
基于前面SSR的局部变化也需要重新渲染整个页面的问题，后续出现了ajax，只请求变化了的数据进行更改，减少了服务器的压力，而把这种方式扩大，就有了客户端渲染。

过程：

1. 浏览器输入url之后先向服务器发起一次请求，服务器返回了一个空的html（body里几乎没有内容，典型的如vue项目只返回一个#app的div）
2. 随后根据scipt标签中的src，再次请求服务器，服务器返回页面所需要的js文件
3. 在获取js文件之后，页面便由js控制后续，如ajax请求，交互事件等，通过请求服务器获取的数据来在浏览器内进行渲染。


![在这里插入图片描述](https://mp-af7fce00-5123-404b-a663-efef7a2e5985.cdn.bspapp.com/blog/SSR/CSR.png)
> 图片来自b站水哥nuxt3

优点：

- 成本较低
  - 服务端压力变小，只响应必要的数据
  - 生成一个纯静态 HTML 文件（如 index.html）+ 静态资源（JS/CSS），丢到 CDN 上就能跑，运维成本低。
- 开发速度
  -  完全在客户端工作时，无需担心代码的服务器兼容性，例如使用仅限浏览器的 API，如 window 对象。
- 离线支持
  - 由于代码完全在浏览器中运行，即使没有网络连接也能正常工作。
- 页面切换流畅，体验好
  - 初次加载之后，页面切换是通过 JS 控制的，无需刷新页面。
  - 路由跳转快，且可以配合缓存、懒加载等技术优化性能。

缺点：

-  首屏加载慢
   - 首次访问时，浏览器要先下载 JS，执行完才会生成页面内容。
   - 对网络慢或设备性能差的用户非常不友好，白屏时间长。

- SEO 不友好
  - 默认返回的 index.html 里面几乎是空的，搜索引擎爬虫抓不到有效信息，导致页面难以被索引。
  - 对于内容站、商品页、博客等要求 SEO 的项目极其不利。

适用：

客户端渲染适合高度交互的 Web 应用，这些应用无需索引或用户经常访问。它可以利用浏览器缓存，在后续访问时跳过下载阶段，例如 SaaS、后台管理应用或在线游戏。

## 同构渲染
nuxt采用的同构渲染（通用渲染）结合了上面两种渲染方式优点在访问（刷新）页面时，先从服务器获取完整的html，用户可以及时看到页面，同时后续页面的交互操作由js接管。这样既保证了首屏的加载速度和SEO优化，还保留了客户端渲染的优势。

![在这里插入图片描述](https://mp-af7fce00-5123-404b-a663-efef7a2e5985.cdn.bspapp.com/blog/SSR/同构渲染.png)
![在这里插入图片描述](https://mp-af7fce00-5123-404b-a663-efef7a2e5985.cdn.bspapp.com/blog/SSR/同构渲染2.png)
> 官方


![在这里插入图片描述](https://mp-af7fce00-5123-404b-a663-efef7a2e5985.cdn.bspapp.com/blog/SSR/同构渲染3.png)
> 图片来自b站水哥nuxt3

## 边缘渲染
更像是一种加速渲染策略，而不是实际渲染模式，由nuxt自动完成，提升用户体验。

![在这里插入图片描述](https://mp-af7fce00-5123-404b-a663-efef7a2e5985.cdn.bspapp.com/blog/SSR/边缘渲染.png)
> 官方介绍


## 混合渲染
nuxt3中提供混合渲染的方式，允许自定义哪些路由是客户端渲染，哪些是服务端渲染，这种方式更加灵活地提高了一个网页的性能及用户体验。
比如一个博客网站内部还有管理文章的功能，则每个内容页面应主要为静态并一次性生成，但管理部分需要注册并更像一个动态应用。

 **配置方法**
 
**1. routeRules**

> nuxt.config.ts
```ts
export default defineNuxtConfig({
  routeRules: {
    // 首页在构建时预渲染
    '/': { prerender: true },
    // 产品页面按需生成，后台重新验证，缓存直到 API 响应变化
    '/products': { swr: true },
    // 产品页面按需生成，后台重新验证，缓存 1 小时（3600 秒）
    '/products/**': { swr: 3600 },
    // 博客文章页面按需生成，后台重新验证，在 CDN 上缓存 1 小时（3600 秒）
    '/blog': { isr: 3600 },
    // 博客文章页面按需生成，直到下次部署，缓存在 CDN 上
    '/blog/**': { isr: true },
    // 管理仪表板仅在客户端渲染
    '/admin/**': { ssr: false },
    // 在 API 路由上添加 CORS 头
    '/api/**': { cors: true },
    // 重定向旧 URL
    '/old-page': { redirect: '/new-page' }
  }
})
```

**2. defineRouteRules**
在页面级别定义路由规则以实现混合渲染。
> pages/index.vue
```html
<script setup lang="ts">
defineRouteRules({
  prerender: true
})
</script>

<template>
  <h1>你好，世界！</h1>
</template>
//当运行 nuxt build 时，首页将在 .output/public/index.html 中被预渲染并以静态方式提供。
```

**3.   \<ClientOnly>**

\<ClientOnly> 组件用于专门在客户端渲染组件。
属性：
`placeholderTag | fallbackTag` ：指定在服务器端渲染的标签。
`placeholder | fallback` ：指定在服务器端渲染的内容。
```html
<template>
  <div>
    <Sidebar />
    <!-- <Comment> 组件仅在客户端渲染 -->
    <ClientOnly fallback-tag="span" fallback="正在加载评论...">
      <Comment />
    </ClientOnly>
  </div>
</template>
```
**4. useFetch & useAsyncData **

默认情况下两个方法都会在页面水合前获取数据，即在服务端先提前获取数据，客户端不会发起请求，而在页面导航时重新发起请求获取数据以保证数据的更新。
可以通过一些参数配置来进行自定义请求发起时机：
1. lazy
默认情况下，在页面切换时会先等待数据请求完毕再进入页面，而将lazy设置为true之后，会先进入页面，再加载数据，但是需要通过status来进行判断。
```html
<script setup lang="ts">
const { status, data: posts } = useFetch('/api/posts', {
  lazy: true
})
</script>

<template>
  <!-- 你需要处理加载状态 -->
  <div v-if="status === 'pending'">
    加载中 ...
  </div>
  <div v-else>
    <div v-for="post in posts">
      <!-- 进行操作 -->
    </div>
  </div>
</template>
```
或者直接用useLazyFetch 和 useLazyAsyncData 实现相同效果
```html
<script setup lang="ts">
const { status, data: posts } = useLazyFetch('/api/posts')
</script>
```
2. server
将 server 选项设置为 false 可以仅在客户端执行调用。在初始加载时，数据不会在水合完成之前获取，因此同上需要处理status，但在后续客户端导航时，数据会在加载页面之前等待。
结合 lazy 选项，这对于首次渲染不需要的数据（例如，非 SEO 敏感数据）非常有用。

```ts
// 此调用在水合之前执行
const articles = await useFetch('/api/article')

//此调用仅在客户端执行
const { status, data: comments } = useFetch('/api/comments', {
  lazy: true,
  server: false
})
```