---
title: 'nuxt中在hooks外部声明共享状态的坑'
description: 'hooks外部共享状态和useState的区别'
date: '2025-9-10'
---

## 声明共享状态的一些方式
- pinia
- provide/inject
- useState
-  hooks函数外部声明变量

## hooks外部声明的状态

在一般的hooks下，变量，方法声明在内部

```ts
export const useRiven = () => {
  const money = ref(0) 
  
  const earnMoney () => {
     money.value ++
  }

  return {
     money,
     earnMoney
  }
 }
```

在组件中使用
```html
<template>
  <div>
  我现在有：{{money}} 元
  </div>
   <button @click='earnMoney'>赚一块钱</button>
</template>
```
 ```ts
 <script setup lang="ts">
 const { money, earnMoney } = useRiven()
</script>
 ```
 
 这里每次点击按钮，money都会理所应当地加一，但在别的组件中使用这个money，值还是0。
 
 因为每次调用hooks，都是新创建了一个单例，内部的变量都是独立的，如果想要将变量在组件之间共享，可以把变量提升到hooks的外部。
 
 ```ts
 const money = ref(0) 
  
 export const useRiven = () => {
  const earnMoney () => {
     money.value ++
  }

  return {
     money,
     earnMoney
  }
 }
```

这种方式声明money，在A组件中改变，在B组件中使用的也会是同一个。

这是一种非常轻量化的全局状态方式，但只建议在客户端渲染的项目下使用，或者是在自己的小项目中偷偷懒。

## 坑点

在迁移项目时，我们选择将原有的一些变量，方法，从pinia改成这种hooks加外部变量的方式。
（其实我觉得好像没什么必要，还多了一些潜在的风险）

起初在本地开发，内网，预发布测试时一切都是正常的，直到上线之后，数据变得极其抽风，每一次刷新页面获得的数据都不一样。

## 原因

在nuxt的SSR下，该方式是全局单例，会有数据串号风险。比如：

用户 A 访问时 money = 1，

用户 B 访问时可能直接拿到 money = 1（而不是 0）

所以在本地开发时，服务端访问量并不大，没有发现这种隐藏的问题，上线之后才暴露出来。

## 避免
最快的修复方法是将money变为useState声明
 ```ts
 export const useRiven = () => {
  const money = useState('money', ()=> 0)
  const earnMoney () => {
     money.value ++
  }

  return {
     money,
     earnMoney
  }
 }
```
useState 在 SSR 场景下会自动处理“每个请求一份独立的 state”,保证了每份请求数据的独立。