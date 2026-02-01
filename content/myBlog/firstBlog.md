---
title: '我的第一封面经'
description: '简单总结一下我的第一次面试'
date: '2025-4-17'
---

## 前言
第一篇博客，简单做个第一次的面试总结吧。这家公司比较看重基础，基本都是基础的问一遍，再根据简历上的项目来问具体的技能点。

---


## 一、块元素和行内元素有哪些？
- 块元素（block）：自己占一整行，可设置宽高。如：div, p, h1~h6, ul, li, section, form
- 行内元素（inline）：只占内容宽度，不可设置宽高。如：span, a, img, strong, em
- 行内块（inline-block）：结合两者，能设置宽高但不换行。如：input, button
## 二、如何把一个元素水平垂直居中？
- text-align: center;（文本或inline元素）
- margin法
- `display: flex; justify-content: center;  align-items: center;   `
- `grid + place-items: center`
- 绝对定位 + transform
`position: absolute; left: 50%; top:50%; transform:transform(-50%,-50%);`

## 三、css的优先级
   **!important最高**
   
评分机制
![pic1](https://img.amz123.com/upload/image_cloud/202511/1762933714725240_%E4%B8%BBk.webp)

![pic2](https://i-blog.csdnimg.cn/direct/5d2d5ff89e064d8ab60dd5251cae7726.png)
## 四、怎么优化css（外观和性能）？
外观：
1. 统一视觉规范
 用变量或设计系统统一颜色 / 字体 / 间距 (CSS 变量 / SCSS / Tailwind)
`:root {
  --primary-color: #4f46e5;
  --spacing-md: 1rem;
}`
2. 响应式设计
用媒体查询适配多设备
`@media (max-width: 768px) {
  .nav { display: none; }
}`
Tailwind中的断点等各种响应式属性
![pic3](https://mp-af7fce00-5123-404b-a663-efef7a2e5985.cdn.bspapp.com/blog/first-blog/pic3.png)
`<div class=" text-sm sm:text-base md:text-lg lg:text-xl bg-blue-500 text-white">123</div>`

3. 过渡 & 动画优化体验
`button {
  transition: all 0.3s ease-in-out;
}
`
4. 合理使用现代布局  
用 flex, grid 实现布局，替代 float、position 乱堆
布局清晰，可维护性高

性能：
1. 减少不必要的 CSS
删除未使用的样式（推荐工具：PurgeCSS、unocss、Tailwind 自带）
分模块写样式，别全写在一个大文件里
2. 使用 CSS 压缩和合并
压缩：减少文件体积（去空格注释）
合并：多个 CSS 文件合成一个，减少请求
构建工具如 Vite / Webpack 一键搞定
3. 避免复杂选择器(浏览器解析复杂嵌套选择器更慢)
**/* ❌ 低性能 */**
`body div ul li span {}`
**/* ✅ 建议：扁平、类选择器 */**
`.menu-item {}
`
4. 减少重排
尽量避免频繁修改 layout-tree（会使浏览器重新计算布局样式）
用 transform, opacity 做动画更高效或者gsap动画库（不经过浏览器主线程）

5. 利用缓存 + CDN 加速
**样式文件设定缓存策略**
用 CDN 提供的公共样式（如 Tailwind、Bootstrap）

6. 用 CSS 框架提升效率
各种css库

小结：外观统一，交互顺滑；性能精简，动画靠库

## 五、JS中有哪些循环方法？
for
`for (let i = 0; i < 5; i++)`、`for (let key in obj)`、`for (let val of arr)`
while
`while(){}`、`do{}while()`
arr
- forEach
- map(返回新数组)
- filter(返回符合条件的子集)
- some(至少有一个满足就返回true)
- every(所有都满足才返回 true)
- reduce(汇总、累加)
- find / findIndex(查找第一个符合条件的元素/索引)
## 六、怎么跳出多重循环？
break label，跳出最外层的标记
```js
outer: for (let i = 0; i < 5; i++)
       {
         for(let j = 0; j < 5; j++)
           if(j==2) break outer
                                    }
```

## 七、页面白屏进不去可能是什么原因？
- 控制台报错（JS 报错或资源加载失败）
- 网络面板看接口或资源是否挂掉
- app.js 或 index.html 没加载成功？
- 路由/懒加载配置异常？

## 八、白屏时间长该怎么优化？

1. ### 网络层优化（让页面快“下载”）
- 资源压缩与合并
    - 使用 gzip / brotli 压缩 HTML/CSS/JS
    - 图片压缩（webp、avif）
    - 多个文件打包合并，减少请求数量（也要控制 bundle 体积）
- 使用 CDN
   - JS库/图片走 CDN，加速加载速度
- 开启缓存
   - HTTP 缓存策略合理设置，提升二次访问速度（Cache-Control, ETag）
 - 懒加载非首屏资源
    -  图片、路由组件、JS 分包，使用动态 import 拆包
 
2.  ### 构建层优化（让页面快“启动”）
- Tree-Shaking 移除无用代码
- 按需引入 UI 组件库
- 异步组件 + 路由懒加载
   *异步组件：* 
 ```js
 const LazyChart = defineAsyncComponent(() => import('./components/MyChart.vue'));
```
   *路由懒加载：*
   ```js
 const Home = () => import('@/views/Home.vue');
```

- **缩小首屏 JS Bundle**（只加载必须资源,拆分业务模块,延迟加载不重要的库）
   - 使用 splitChunks/manualChunks 拆包（Webpack/Vite配置）
   - 将大模块（echarts, moment）单独拆出来延迟加载（按需加载）
- SSR / Prerender
   -  Vue/Nuxt 开启 SSR，减少白屏时间
   - 静态页面预渲染（适合内容静态场景）
 
3.  ### 运行时优化（让页面快“渲染”）
- 避免阻塞主线程
  - 避免同步代码、定时器过多、复杂计算阻塞渲染
  - 利用 requestIdleCallback / web worker 异步执行复杂逻辑
- 避免大型 DOM 操作
    -  避免大型 DOM 操作
    - 避免使用 v-if 控制整个页面区域（用 v-show 或懒加载）
 
4. ### 用户体验优化（让用户“感觉”快）
- Skeleton骨架屏
- Loading动画
- 页面预加载（prefetch/preload）

小结
让浏览器尽快拿到并执行最关键的 HTML/CSS/JS，并减少首屏需要的内容大小，同时给用户一个‘可感知’的反馈。

## 九、如何上传，读文件？

- FileReader对象 只能访问用户明确选择的文件内容，它不能用于从用户的文件系统中按路径名读取文件。[FileReader文档](https://developer.mozilla.org/zh-CN/docs/Web/API/FileReader)
![pic4](https://mp-af7fce00-5123-404b-a663-efef7a2e5985.cdn.bspapp.com/blog/first-blog/pic4.png)
```vue
<input type="file" id="fileInput" />
<script>
  document.getElementById('fileInput').addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = function () {
      const content = reader.result;
      console.log('📄 文件内容：', content);

      // 可以在这里做后续处理，比如 JSON.parse(content)
    };

    reader.onerror = function () {
      console.error('❌ 读取失败：', reader.error);
    };

    reader.readAsText(file); // 如果是文本类型的文件
  });
</script>
```
- DataTransfer 对象用于保存拖动并放下（drag and drop）过程中的数据。它可以保存一项或多项数据。[DataTransfer文档](https://developer.mozilla.org/zh-CN/docs/Web/API/DataTransfer)
```vue
<style>
  #drop-area {
    width: 300px;
    height: 200px;
    border: 2px dashed #ccc;
    border-radius: 10px;
    text-align: center;
    line-height: 200px;
    font-size: 16px;
    color: #888;
  }
</style>

<div id="drop-area">拖拽文件到这里上传</div>

<script>
  const dropArea = document.getElementById('drop-area');

  // 阻止默认行为（防止打开文件）
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    dropArea.addEventListener(eventName, e => e.preventDefault(), false);
  });

  // 高亮效果（可选）
  dropArea.addEventListener('dragover', () => {
    dropArea.style.borderColor = '#409EFF';
    dropArea.style.color = '#409EFF';
  });

  dropArea.addEventListener('dragleave', () => {
    dropArea.style.borderColor = '#ccc';
    dropArea.style.color = '#888';
  });

  // 拖拽释放
  dropArea.addEventListener('drop', e => {
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      console.log('📦 拖拽上传文件:', file);

      const reader = new FileReader();
      reader.onload = () => {
        console.log('📄 文件内容:', reader.result);
        // 可以处理内容，比如 JSON.parse(reader.result)
      };
      reader.readAsText(file); // 文本文件读取
    }

    // 还原样式
    dropArea.style.borderColor = '#ccc';
    dropArea.style.color = '#888';
  });
</script>
```
- featch()读取服务器端文件

## 十、vue部署打包优化
    跟上面优化白屏时间差不多
   体积优化
 - 按需引入UI组件
 - 第三方库使用 CDN 引入，打包时 external 掉
 - Tree-shaking
 - 压缩图片和资源（vite-plugin-imagemin）
 - 开启 Gzip / Brotli 压缩（vite-plugin-compression）

构建优化
- 分包策略（代码分割）
  - 路由懒加载
  - 第三方库分包
-  缓存优化(文件名加 hash，如 [name].[hash].js，配合浏览器缓存机制)
- 清除 console.log 和 debugger
```ts
terserOptions: { 
  compress: {
    drop_console: true,
    drop_debugger: true
  }
}
```
部署优化

- 开启 SSR / 预渲染
- 懒加载图片 + Skeleton 页面
- 合理设置缓存策略

## 十一、扫二维码登录怎么实现？

 1. 获取二维码
 2. 展示二维码
 3. 轮询 / WebSocket 等待确认
 4. 登录成功跳转首页


## 十二、vue2和vue3的区别
| |Vue2|	Vue3  |
|--|--|--|
|响应式原理 | Object.defineProperty | Proxy（更强大） |
|API 风格 |选项式API |组合式API |
|性能 | 中等|启动更快、渲染更快 |
|TypeScript 支持 | 支持一般|原生支持，更友好 |
|Tree-shaking |不支持 | 支持，打包更小|
|新特性| ———| `<script setup>, Teleport, Suspense, Fragments 等`|
|状态管理|VueX|Pinia|

## 十三、v-if和v-show有什么不一样？
|v-if|v-show  |
|--|--|
| 每次条件变化都会重新创建或销毁 DOM 元素 | 元素始终存在 DOM 中，只是通过display: none 控制显示 |
|渲染开销	较大，因为要动态插入或删除节点|渲染开销小，因为一开始就渲染好了，只是隐藏了|
|频繁切换开销高（频繁插入/移除 DOM）|频繁切换开销低（只修改CSS）|

 - v-if
条件不常变化，例如一次性加载（如登录后才显示的页面）
- v-show
条件频繁切换，例如切换 tab 页、展开/收起菜单

## 十四、vuex和pinia的区别
![pic5](https://mp-af7fce00-5123-404b-a663-efef7a2e5985.cdn.bspapp.com/blog/first-blog/pic5.png)
- vuex
```js
// store.js
import { createStore } from 'vuex'

export default createStore({
  state: {
    count: 0
  },
  mutations: {
    increment(state) {
      state.count++
    }
  },
  actions: {
    asyncIncrement({ commit }) {
      setTimeout(() => {
        commit('increment')
      }, 1000)
    }
  }
})
```
调用时
```js
store.commit('increment')
store.dispatch('asyncIncrement')
```
- pinia
```js
// stores/counter.js
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  state: () => ({
    count: 0
  }),
  actions: {
    increment() {
      this.count++
    },
    async asyncIncrement() {
      await new Promise(resolve => setTimeout(resolve, 1000))
      this.increment()
    }
  }
})
```
调用时
```js
const counter = useCounterStore()
counter.increment()
counter.asyncIncrement()
```
小结：基本只有vue2用vuex，其他都用pinia
![pic6](https://mp-af7fce00-5123-404b-a663-efef7a2e5985.cdn.bspapp.com/blog/first-blog/pic6.png)

## 十五、如果有几百张图片，应该如何显示？
需要考虑到：
- 页面初始加载速度
- 滚动流畅度 
- 用户等待时间
- 网络带宽
- 手机/低配电脑的性能适配

懒加载+虚拟列表
- 懒加载
只加载用户视口内的图片，避免一开始加载全部图片，节省带宽 & 加快速度。

 原生：
```js
<img src="image.jpg" loading="lazy" />
```
![pic7](https://mp-af7fce00-5123-404b-a663-efef7a2e5985.cdn.bspapp.com/blog/first-blog/pic7.png)

vue插件
 ```js
 import VueLazyload from 'vue-lazyload'

const loadimage = require('assets/img/common/loading.gif')
 const errorimage = require('assets/img/common/error.gif')

Vue.use(VueLazyload, {
  loading:loadimage,
  error:errorimage 
})
 ```
   ```js 
   <img v-lazy="imgUrl" />
   ```
   - 虚拟列表
只渲染视口内可见的 DOM 节点，可极大减轻 DOM 压力，提升滚动流畅度。

Vue3 使用 vue-virtual-scroller
```js
<template>
  <RecycleScroller
    :items="images"
    :item-size="200"
    key-field="id"
    class="scroller"
  >
    <template #default="{ item }">
      <img :src="item.url" loading="lazy" />
    </template>
  </RecycleScroller>
</template>

<script setup>
import { RecycleScroller } from 'vue-virtual-scroller'
import 'vue-virtual-scroller/dist/vue-virtual-scroller.css'

const images = ref([...Array(500)].map((_, i) => ({
  id: i,
  url: `/images/${i}.jpg`
})))
</script>
```
  js实现可以看这个博主，写的很好：[Vue 图片懒加载 之 Vue-Lazyload、js原生实现原理](https://blog.csdn.net/muzidigbig/article/details/115376889)

 > 版权声明：该文为muzidigbig博主原创文章，遵循 CC 4.0 BY-SA 版权协议，转载请附上原文出处链接和本声明。
原文链接：https://blog.csdn.net/muzidigbig/article/details/115376889



---

